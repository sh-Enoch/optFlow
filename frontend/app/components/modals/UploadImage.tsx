import React from "react";

interface UploadImageProps {
  onClose: () => void;
}

function UploadImage({ onClose }: UploadImageProps) {
  return (
    <div>
      <button type="button" onClick={onClose}>
        Close
      </button>
      <div>UploadImage</div>
    </div>
  );
}

export default UploadImage;
