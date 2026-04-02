import React, { useState } from "react";

const images = [
  {id : 1  ,  url : "https://picsum.photos/id/1016/300/300" },
  {id : 2  ,  url : "https://picsum.photos/id/1018/300/300" },
  {id : 3  ,  url : "https://picsum.photos/id/1020/300/300" },
  {id : 4  ,  url : "https://picsum.photos/id/1024/300/300" },
  {id : 5  ,  url : "https://picsum.photos/id/1035/300/300" },
  {id : 6  ,  url : "https://fastly.picsum.photos/id/11/3888/2592.jpg?hmac=dkM-BSWi2m7YAH3n-fvvXSzUS4k668DYPBZ6UVoJN10"},
  {id : 7  ,  url : "https://fastly.picsum.photos/id/122/3888/2592.jpg?hmac=xkROmdWG_MzDmpTM2MTawXrpURb60jcTqzkxatKBbOk"},
  {id : 8  ,  url : "https://fastly.picsum.photos/id/77/450/300.jpg?hmac=V_LawevwSaVitpQs2t7AnuBi84UPSNl1Qp3PmKkmaXc"},
];

function FilesSearch() {
  const [selectedImage, setSelectedImage] = useState(images[2]);

  return (
    <div style={{ padding: "20px" , marginLeft: "95px" }}>

      
      {selectedImage && (
        <div style={{ marginBottom: "80px", textAlign: "center", background:"#fff",width:"600px" ,height:"600px" ,display:"flex",
            justifyContent:"center",alignItems:"center",borderRadius:"20px",marginLeft:"25%"
        }}>
          <h2>{selectedImage.name}</h2>

          <img
            src={selectedImage.url}
            alt={selectedImage.name}
            style={{
              width: "400px",
              height: "400px",
              objectFit: "cover",
              borderRadius: "10px",
            }}
          />
        </div>
      )}
      <div
        style={{
          display: "flex",
          gap: "10px",
          flexWrap: "wrap"
        }}
      >
        {images.map((img) => (
          <img
            key={img.id}
            src={img.url}
            alt={img.name}
            onClick={() => setSelectedImage(img)}
            style={{
              width: "150px",
              height: "150px",
              objectFit: "cover",
              cursor: "pointer",
              borderRadius: "8px",
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default FilesSearch;