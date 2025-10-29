import React, { useRef, useState, useEffect, useContext } from "react";
import Webcam from "react-webcam";
import { Button } from "antd";

import CameraAltIcon from "@mui/icons-material/CameraAlt";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import { Box, IconButton } from "@mui/material";
import { ThemeContext } from "../../providers";
import "./styles.css";

interface PhotoInputProps {
  data: any;
  component: any;
  args: any;
  onChange: (component: any, value: any) => void;
}

export const TakePhotoInput = (props: PhotoInputProps) => {
  const webcamRef = useRef(null);
  const [isWebcamOpen, setIsWebcamOpen] = useState(false);
  const [isFrontCamera, setIsFrontCamera] = useState(false);
  const [hasMultipleCameras, setHasMultipleCameras] = useState(false);
  const { theme } = useContext(ThemeContext);

  const { data, component, onChange, args, ...rest } = props;
  const [files, setFiles] = useState(data[component.comp_id] ?? []);
  const [defaultFiles, setDefaultFiles] = useState(component.default_value ??  []);
  const [previewUrl, setPreviewUrl] = useState();

  useEffect(() => {
    if (files.length > 0) {
      onChange(component, files);
    }
  }, [files]);


  //Manage Preview url from capture photo which content image only.
  useEffect(() => {
    let objectUrl;
    if (files[0] && files[0].content) {
      const blob = new Blob([files[0].content], { type: files[0].metadata.type });
      objectUrl = URL.createObjectURL(blob);
      setPreviewUrl(objectUrl);
    }
    return () => {
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [files]);


  useEffect(() => {
    const setDefaultPhoto = async () => {
      if (defaultFiles.length > 0 && defaultFiles[0].content && typeof defaultFiles[0].content === "string") {
        const base64 = defaultFiles[0].content;
        const binary = atob(base64);
        const len = binary.length;
        const buffer = new ArrayBuffer(len);
        const view = new Uint8Array(buffer);
        for (let i = 0; i < len; i++) {
          view[i] = binary.charCodeAt(i);
        }
        const convertedFile = {
          content: buffer,
          metadata: {
            ...defaultFiles[0].metadata,
            uid: 123456, // generate unique UID if needed
            success: true,
          },
        };
        setFiles([convertedFile]);
      }
    };

    setDefaultPhoto();
  }, []);


  useEffect(() => {
    if (!hasMultipleCameras) {
      setIsFrontCamera(true);
    }else{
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

  const capture = async() => {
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
      setFiles([
        {
          content: arrayBuffer,
          metadata: {
            name: "captured_photo.jpg",
            type: "image/jpeg",
            size: file.size,
            uid: 12345,
            success: true,
          },
        },
      ]);
       setIsWebcamOpen(false); // Close webcam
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
    return (
      <Button
        className="camera-icon-btn"
        style={{
          backgroundColor: theme.colors.primary,
          transition: "none",
        }}
        onClick={() => {
          setIsWebcamOpen(true);
        }}>
        <CameraAltIcon
          fontSize="medium"
          sx={{ fontSize: 28, color: "white" }}
        />
      </Button>
    );
  };

  const onRemovePhoto = () => {
    setFiles([]);
    onChange(component, []);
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
            style={{borderRadius: '10px'}}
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
    return (
      <div className="webcam-thumbnail">
        <img  src={previewUrl} />
        <IconButton
          className="delete-btn"
          style={{
            transition: "none",
          }}
          onClick={onRemovePhoto}>
          <DeleteForeverIcon />
        </IconButton>
      </div>
    );
  };

  if (files && files.length) {
    return renderThumbnail();
  }
  return (
    <Box flexDirection="column">
      {!isWebcamOpen  ? (
        renderCameraBtn()
      ) : (
        <Box display="flex" flexDirection="column" alignItems="center">
          { (
            renderCamView()
          )}
        </Box>
      )}
    </Box>
  );
};
