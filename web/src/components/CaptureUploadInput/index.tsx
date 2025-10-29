import React, { useRef, useState, useEffect, useContext } from "react";
import Webcam from "react-webcam";
import { Button } from "antd";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import { Box, IconButton } from "@mui/material";
import { ThemeContext } from "../../providers";
import FileUploadIcon from '@mui/icons-material/FileUpload';
import { UploadImageView } from "./UploadFileView/UploadImageView";
import { ComponentTypes } from "@twin-shared/lib";
import "./styles.css";


interface CaptureUploadInputProps {
  data: any;
  component: any;
  args: any;
  onChange: (component: any, value: any) => void;
}
interface FileMetadata {
  name: string;
  size: number;
  type: string;
  thumbUrl: string;
  uid: string;
}

 interface FileObject {
  content: ArrayBuffer | null;
  metadata: FileMetadata;
}

export const CaptureUploadInput = (props: CaptureUploadInputProps) => {
  const webcamRef = useRef(null);
  const [isWebcamOpen, setIsWebcamOpen] = useState(false);
  const [uploadViewVisible, setUploadViewVisible] = useState(false);
  const [isFrontCamera, setIsFrontCamera] = useState(false);
  const [hasMultipleCameras, setHasMultipleCameras] = useState(false);
  const { theme } = useContext(ThemeContext);

  const { data, component, onChange, args, ...rest } = props;
 
  const addFile = (arrayBuffer: ArrayBuffer, file: File) => {
  const newFile: FileObject = {
    content: arrayBuffer,
    metadata: {
      name: file.name ?? "captured_photo.jpg",
      type: file.type ?? "image/jpeg",
      size: file.size,
      uid: Date.now().toString(),
      thumbUrl: `data:image/jpeg;base64,${btoa(
        String.fromCharCode(...Array.from(new Uint8Array(arrayBuffer)))
      )}`,
    },
  };

   const updatedList = [...(data[component.comp_id] ?? []), newFile];
    onChange?.(component, updatedList); 
}; 

  useEffect(() => {
    if (!hasMultipleCameras) {
      setIsFrontCamera(true);
    } else {
      setIsFrontCamera(false);
    }
  }, [hasMultipleCameras]);

  const dataURLtoFile = (dataUrl, filename) => {
    const arr = dataUrl.split(",");
    const mime = arr[0].match(/:(.*?);/)[1];
    const bstr = atob(arr[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    while (n--) {
      u8arr[n] = bstr.charCodeAt(n);
    }
    return new File([u8arr], filename, { type: "image/jpeg" });
  };

  const flipImageHorizontally = (base64: string): Promise<string> => {
    return new Promise((resolve) => {
      const img = new Image();
      img.src = base64;
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        canvas.width = img.width;
        canvas.height = img.height;

        // Flip horizontally
        ctx.translate(canvas.width, 0);
        ctx.scale(-1, 1);
        ctx.drawImage(img, 0, 0); 
        resolve(canvas.toDataURL("image/jpeg"));
      };
    });
  };

  const capture = async () => {
    const imageSrc = webcamRef.current.getScreenshot();
    if (!imageSrc) return;

    let finalImage = imageSrc;

    if (isFrontCamera) {
      finalImage = await flipImageHorizontally(imageSrc);
    }

    await handleDone(finalImage);
  };

  const handleDone = async (imageSrc) => {
    if (imageSrc) {
      const file: File = dataURLtoFile(imageSrc, "captured_photo.jpg");
      const arrayBuffer = await file.arrayBuffer(); 
      addFile(arrayBuffer,file);  
      setIsWebcamOpen(false);
    }
  };



  const toggleCamera = () => {
    setIsFrontCamera(!isFrontCamera);
  };

  const checkCameras = async () => {
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      const videoInputs = devices.filter(
        (device) => device.kind === "videoinput"
      );
      setHasMultipleCameras(videoInputs.length > 1);
    } catch (error) {
      console.error("Error enumerating devices:", error);
    }
  };

  const handleUserMedia = () => {
    checkCameras();
  };

  useEffect(() => {
    if (isWebcamOpen) {
      checkCameras(); // Only enumerate devices after webcam is opened
    }
  }, [isWebcamOpen]);

  const renderCameraBtn = () => {
    const canAddImage = component?.max_images ? (data[component.comp_id]?? []).length < component?.max_images : true;
    //  {uploadViewVisible && canAddImage ?
    //      :
    //     }

    
    return (canAddImage &&
      uploadViewVisible ? 
      
      <UploadImageView
        component={component}
        data={data}
        onChange={onChange}
        max_images={component?.max_images - (data[component.comp_id]?? []).length}
        onDismiss={() => {
           setUploadViewVisible(false)
        }} 
        args={undefined}    />  
    :
      canAddImage && <div 
      className="upload-container" 
      >
         <Button
          className="camera-icon-btn"
          style={{
            backgroundColor: theme.colors.primary,
            transition: "none"
          }}
          onClick={() => {
            setIsWebcamOpen(true);
          }}>
          <CameraAltIcon
            fontSize="medium"
            sx={{ fontSize: 28, color: "white" }}
          />
        </Button>
 
         <Button
          className="camera-icon-btn"
          style={{
            backgroundColor: theme.colors.primary,
            transition: "none"
          }}
          onClick={() => {
             setUploadViewVisible(true);
          }}>
          <FileUploadIcon
            fontSize="medium"
             sx={{ fontSize: 28, color: "white" }}
          />
        </Button>
        </div>
    );
  };

  const onRemovePhoto = (indexToRemove?: number) => {
        const currentFiles = data[component.comp_id] ?? [];
      if (typeof indexToRemove === "number") {
        // remove only the selected index
        const updatedFiles = currentFiles.filter((_, idx) => idx !== indexToRemove); 
        onChange(component, updatedFiles);
      } else {
        alert('delete all '+indexToRemove);
       } 
       setUploadViewVisible(false);
  };

  const renderCamView = () => {
    return (
      <div className="webcam-container">
        <div className="webcam-relative">
          <Webcam
            audio={false}
            ref={webcamRef}
            screenshotFormat="image/jpeg"
            mirrored={isFrontCamera}
            videoConstraints={{
              facingMode: isFrontCamera ? "user" : "environment",
            }}
            className="webcam-live"
            style={{ borderRadius: '10px' }}
            onUserMedia={handleUserMedia}
          />
        </div>

        <div className="cap-button-row"  >
          <div className="cap-row-button" />
          <div className="cap-row-button">
            <div
              style={{
                justifyContent: "center",
                alignItems: "center",
                display: "flex",
              }}>
              <img src={require("../../assets/images/camera_capture.png")}
                style={{ width: '60px', height: '60px', objectFit: 'contain' }}
                onClick={capture}
              />
            </div>
          </div>

          <div className="cap-row-button" >
            {hasMultipleCameras && (
              <div
                onClick={toggleCamera}
                className="flipCameraContainer"
              >
                <img
                  src={require("../../assets/images/rotation.png")}
                  alt="switch camera"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: 'contain'
                  }}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const renderThumbnail = () => { 
    const allFiles = data[component.comp_id] ?? [];
    if (!allFiles || allFiles.length === 0) return null;
    const isSingle = (data[component.comp_id] ?? []).length === 1;

    return (
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 0,  justifyContent:'center' }}>
        {allFiles.map((file, idx) => {
          const { metadata, content } = file;
          const thumbUrl = metadata.thumbUrl || (content ? `data:${metadata.type};base64,${content}` : undefined);
          return (<div
             key={`thumb-${idx}`}
             style={{width: isSingle ? '100%' : '50%',
               padding: 2 }}
          >
          <div className="webcam-thumbnail">
            <div>
                 <img src={thumbUrl} />
            </div>
             <IconButton
              className="delete-btn1"
              style={{ transition: "none" }}
              onClick={() => onRemovePhoto(idx)}
            >
              <DeleteForeverIcon />
            </IconButton>
          </div>
          </div>
          )
        })}
      </div>
    );
 
  };


  return (<div className="p-2 w-full"> 
    <Box flexDirection="column"> 
      {renderThumbnail()}
      {!isWebcamOpen ? (
        renderCameraBtn()
      ) : (
        <Box display="flex" flexDirection="column" alignItems="center">
          {(
            renderCamView()
          )}
        </Box>
      )}
    </Box>
  </div>
  );
};
