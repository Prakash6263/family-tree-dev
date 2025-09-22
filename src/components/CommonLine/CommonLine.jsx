// import { Button, Image } from 'react-bootstrap';
// import { Link, useNavigate } from 'react-router-dom';
// import LeftArroow from '../../assets/images/LeftArrow.svg';

// const CommonLine = ({ title }) => {
//     const navigate = useNavigate(); // Initialize navigate function

//     return (
//         <div 
//             className='d-flex align-items-center text-decoration-none rounded_border bg_secondary p-3 mb-4' 
//             style={{ cursor: "pointer" }} 
//             onClick={() => navigate(-1)} // Navigate back on click
//         >
//             <Button variant='dark' className='back-button bg_primary rounded-pill me-3'>
//                 <Image className='img-fluid' src={LeftArroow} />
//             </Button>
//             <span className='same_poppins_1'>
//                 {title}
//             </span>
//         </div>
//     );
// };

// export default CommonLine;


"use client"

import { Button, Image } from "react-bootstrap"
import { useNavigate } from "react-router-dom"
import LeftArroow from "../../assets/images/LeftArrow.svg"
import TreeDark from "../../assets/icons/navigation/bold/tree.svg"


const CommonLine = ({ title, showTreeIcon = true }) => {
  const navigate = useNavigate()

  return (
    <div className="d-flex align-items-center justify-content-between text-decoration-none rounded_border bg_secondary p-3 mb-4">
      <div className="d-flex align-items-center" style={{ cursor: "pointer" }} onClick={() => navigate(-1)}>
        <Button variant="dark" className="back-button bg_primary rounded-pill me-3">
          <Image className="img-fluid" src={LeftArroow || "/placeholder.svg"} />
        </Button>
        <span className="same_poppins_1">{title}</span>
      </div>

      {showTreeIcon && (
        <div className="d-flex align-items-center">
          <Image className="img-fluid" src={TreeDark || "/placeholder.svg"} style={{ width: "24px", height: "24px" }} />
        </div>
      )}
    </div>
  )
}

export default CommonLine
