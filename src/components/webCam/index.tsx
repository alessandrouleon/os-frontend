import CloseIcon from "@mui/icons-material/Close";
import { Divider, IconButton } from "@mui/material";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import type { RefObject } from "react";
import { useCallback, useRef, useState } from "react";
import Webcam from "react-webcam";

interface PhotoModalProps {
  handleClose: () => void;
  open: boolean;
  changePhotoNewVisitant: (photo: any) => void;
}

export function PhotoModal({
  handleClose,
  open,
  changePhotoNewVisitant,
}: PhotoModalProps) {
  const [image, setImage] = useState<any>(null);
  const webcamRef = useRef<Webcam>(null);

  function takeSnapshot(webcamRef: RefObject<Webcam | null>) {
    const imageSrc = webcamRef.current?.getScreenshot();
    console.log(imageSrc);
    setImage(imageSrc);
    if (!image && webcamRef.current) {
      const imageSrc = webcamRef.current.getScreenshot();
      setImage(imageSrc);
      changePhotoNewVisitant(imageSrc);
    } else {
      setImage(null);
    }
  }

  const handleClearCapture = () => {
    handleClose();
    setImage(null);
  };

  const FACING_MODE_USER = "user";
  const FACING_MODE_ENVIRONMENT = "environment";

  const videoConstraints = {
    facingMode: FACING_MODE_USER,
  };

  const [facingMode, setFacingMode] = useState(FACING_MODE_USER);

  const handleSwapCamera = useCallback(() => {
    setFacingMode((prevState) =>
      prevState === FACING_MODE_USER
        ? FACING_MODE_ENVIRONMENT
        : FACING_MODE_USER
    );
  }, []);

  const isDisabled = !image;

  return (
    <Dialog open={open} onClose={handleClearCapture} fullWidth maxWidth="md">
      <DialogTitle sx={{ textAlign: "center", position: "relative", pr: 6 }}>
        Câmera
        <IconButton
          aria-label="fechar"
          onClick={handleClearCapture}
          sx={{
            position: "absolute",
            right: 8,
            top: 8,
            color: (theme) => theme.palette.grey[500],
          }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <Divider />
      <DialogContent>
        {!image ? (
          <Webcam
            height={400}
            width={400}
            audio={false}
            style={{
              width: "100%",
            }}
            ref={webcamRef}
            screenshotFormat="image/jpeg"
            videoConstraints={{
              ...videoConstraints,
              facingMode,
            }}
            mirrored
          />
        ) : (
          <img src={image} alt="Captura" style={{ width: "100%"}} />
        )}
      </DialogContent>
      <DialogActions
        sx={{
          padding: "0px 25px 25px 25px",
        }}
      >
         <Button onClick={handleClearCapture} variant="outlined">
          Cancelar
        </Button>
        <Button onClick={handleSwapCamera} variant="outlined">
          Mudar Camera
        </Button>
        <Button onClick={() => takeSnapshot(webcamRef)} variant="outlined">
          {image ? "Tirar outra foto" : "Capturar"}
        </Button>
        <Button
          onClick={handleClearCapture}
          variant="contained"
          disabled={isDisabled}
        >
          Usar foto
        </Button>
      </DialogActions>
    </Dialog>
  );
}