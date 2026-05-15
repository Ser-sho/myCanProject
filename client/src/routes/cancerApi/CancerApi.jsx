import "./cancerApi.css";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from 'axios';

function CancerApi() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const mutation = useMutation({
    mutationFn: (text) => {
      return fetch(`${import.meta.env.VITE_API_URL}/api/chats`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text }),
      }).then((res) => res.json());
    },
    onSuccess: (id) => {
      queryClient.invalidateQueries({ queryKey: ["userChats"] });
    
      // Prompt user before redirection
     const userConfirmed = window.confirm("You will be redirected to another page. Do you want to continue?");
     if (userConfirmed) {
       navigate(`/dashboard/chats/${id}`);
     }
     
    },
  });

  const [image, setImage] = useState(null);
  const [imageName, setImageName] = useState('');
  const [prediction, setPrediction] = useState('');
  const [showPopup, setShowPopup] = useState(false);
  const [userInput, setUserInput] = useState('');
  const [isPanelVisible, setIsPanelVisible] = useState(false); // Renamed for clarity

  
  const handleImageChange = (e) => {
    if (e.target.files[0]) {
      setImage(e.target.files[0]);
      setImageName(e.target.files[0].name);
      setShowPopup(false);
      setUserInput('');
    } else {
      setImageName('');
    }
  };

  const handleCancel = () => {
    setImage(null);
    setImageName('');
  };

  const handleUpload = async () => {
    if (!image) {
      setShowPopup(true);
      return;
    }

    const formData = new FormData();
    formData.append('file', image);

    try {
      const response = await axios.post('http://localhost:5000/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setPrediction(response.data.prediction);
      setIsPanelVisible(true); // Show panel with prediction
      setUserInput('');
      setImageName('');
      setImage(null);
    } catch (error) {
      console.error(error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (image) {
      handleUpload();
    } else if (userInput) {
      mutation.mutate(userInput);
    } else {
      setShowPopup(true);
    }
  };

  const handleInputChange = (e) => {
    const inputValue = e.target.value;
    setUserInput(inputValue);
    setImage(null);
  };
 

  const closePanel = () => {
    setIsPanelVisible(false); // Close the panel when 'X' is clicked
    setPrediction(''); // Clear prediction
  };

  const [showPanel, setShowPanel] = useState(false);
  const [contentType, setContentType] = useState('');


  const cancerInfo = {
    nv: {
      title: "Melanocytic Nevi (nv)",
      symptoms: "Small, round moles with uniform color, typically benign.",
      causes: "Genetic factors and UV exposure.",
      diagnosis: "Visual examination, biopsy if changes occur.",
      treatment: "Usually no treatment; removal if necessary."
    },
    mel: {
      title: "Melanoma (mel)",
      symptoms: "Dark, irregular spots, often with varied colors and edges.",
      causes: "High UV exposure, genetic predisposition.",
      diagnosis: "Dermatological examination, biopsy.",
      treatment: "Surgical removal, chemotherapy, immunotherapy."
    },
    bkl: {
      title: "Benign Keratosis-like Lesions (bkl)",
      symptoms: "Waxy, rough lesions; often tan, brown, or black.",
      causes: "Aging, sun exposure.",
      diagnosis: "Physical exam; biopsy if unusual changes.",
      treatment: "Removal if irritated or for cosmetic reasons."
    },
    bcc: {
      title: "Basal Cell Carcinoma (bcc)",
      symptoms: "Pearly or waxy bumps, often on sun-exposed areas.",
      causes: "Chronic sun exposure.",
      diagnosis: "Skin biopsy.",
      treatment: "Surgical excision, topical treatment, radiation."
    },
    akiec: {
      title: "Actinic Keratoses (akiec)",
      symptoms: "Rough, scaly patches, often red or brown.",
      causes: "Chronic UV exposure.",
      diagnosis: "Dermatologic evaluation, biopsy if suspicious.",
      treatment: "Cryotherapy, topical medications."
    },
    vas: {
      title: "Vascular Lesions (vas)",
      symptoms: "Red, purple, or blue marks, due to blood vessels.",
      causes: "Genetic or acquired factors.",
      diagnosis: "Physical exam, sometimes imaging.",
      treatment: "Laser therapy, sclerotherapy if needed."
    },
    df: {
      title: "Dermatofibroma (df)",
      symptoms: "Firm, small nodules, usually brown or tan.",
      causes: "Minor skin injuries, insect bites.",
      diagnosis: "Clinical evaluation; biopsy if uncertain.",
      treatment: "Usually none needed; removal if symptomatic."
    }
  };

  const handleClick = (type) => {
    setContentType(type);
    setShowPanel(true);
  };
 
    const [showImageWarning, setShowImageWarning] = useState(false);
  
    const handleImageClick = () => {
      setShowImageWarning(true);
    };
  
    const closeWarning = () => {
      setShowImageWarning(false);
    };
  
    const imageTitles = [
      "Melanocytic nevi (nv)",
      "Melanoma (mel)",
      "Benign keratosis-like lesions (bkl)",
      "Basal cell carcinoma (bcc)",
      "Actinic keratoses (akiec)",
      "Vascular lesions (vas)",
      "Dermatofibroma (df)",
    ];


    
  

  return (
    <div className="container">
      <h2 className="title">Skin Cancer Awareness and Detection</h2>
      <p className="overview">
        Skin cancer — the abnormal growth of skin cells — most often develops on skin exposed to the sun.
        This project not only raises awareness on skin cancer types, like basal cell carcinoma, squamous cell carcinoma,
        and melanoma, but also highlights various skin conditions and the importance of early detection for successful treatment.
      </p>

      <div className="options">
        <div className="option" onClick={() => handleClick('symptoms')}>
          <img src="/symptoms.png" alt="Symptoms" />
          <span>Symptoms & Causes</span>
        </div>
        <div className="option" onClick={() => handleClick('treatment')}>
          <img src="/treatment.png" alt="Diagnosis" />
          <span>Diagnosis & Treatment</span>
        </div>
        <div className="option" onClick={() => window.open("https://www.mayoclinic.org/")}>
          <img src="/more.png" alt="More Information" />
          <span>More Information</span>
        </div>

        {showPanel && (
        <div className="panel">
          <h3 style={{ color: '#5e0f34d3' }}>
            {contentType === 'symptoms' ? 'Symptoms & Causes' : 'Diagnosis & Treatment'}
            <span className="close-btn" onClick={() => setShowPanel(false)}>×</span>
          </h3>
          {Object.values(cancerInfo).map((info, index) => (
            <div key={index} className="info-section">
              <h4>{info.title}</h4>
              <p>{contentType === 'symptoms' ? info.symptoms : info.diagnosis}</p>
              <p>{contentType === 'symptoms' ? info.causes : info.treatment}</p>
            </div>
          ))}
        </div>
        )}
      </div>

      <div className="image-gallery">
        {Array.from({ length: 7 }).map((_, idx) => (
          <div className="image-container" key={idx} onClick={handleImageClick}>
            <img src={`/images/image${idx + 1}.jpg`} alt={`Image ${idx + 1}`} className="blurred" />
            <span>{imageTitles[idx]}</span>
          </div>
        ))}
      </div>

      {showImageWarning && (
        <div className="warning-overlay" onClick={closeWarning}>
          <div className="warning">
            <p>Warning: This image may contain sensitive information.</p>
            <button onClick={closeWarning}>Close</button>
          </div>
        </div>
      )} 
     <div className="form-container ">
      <form className="newForm" onSubmit={handleSubmit}>
       
      {showPopup && (
          <div className="popup-message">
            <p>No selected Image or Text.</p>
            <button onClick={() => setShowPopup(false)}>Close</button>
          </div>
        )} 
        <label htmlFor="file-upload" className="custom-file-upload">
          <img src="/attachment.png" alt="Upload image" />
        </label>
        <input
          id="file-upload"
          type="file"
          onChange={handleImageChange}
          style={{ display: "none" }}
        />

        {image && (
          <div className="image-preview">
            <p>{imageName}</p>
            <div className="preview-wrapper">
              <img
                src={URL.createObjectURL(image)}
                alt="Selected"
                className="preview-image"
              />
              <span className="cancel-icon" onClick={handleCancel}>
                ✖
              </span>
            </div>
          </div>
        )}

        <input
          type="text"
          name="text"
          onChange={handleInputChange}
          value={userInput}
          placeholder="Ask anything..."
          style={{ marginRight: "10px" }} 
        />

        <button className="upload-btn" type="submit">
          <img src="/arrow.png" alt="Submit" />
        </button>

        

        {isPanelVisible && (
        <div className="newPanel">
      <h3>
       Evaluation:
       <span className="close-btn" onClick={() => setIsPanelVisible(false)}>✖</span>
      </h3>
       <div className="newPanel-content">
       <p>{prediction}</p>
       <p>If you do not understand {prediction}.</p> 
       <p>just type what {prediction}</p>
       </div>
      </div>
       )}
       
      </form>

      </div>
    </div>
  );
}

export default CancerApi;


{/*original*/}