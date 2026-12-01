import cornerBottomLeft from '../assets/corner-bottom-left.svg'
import cornerBottomRight from '../assets/corner-bottom-right.svg'
import cornerTopLeft from '../assets/corner-top-left.svg'
import cornerTopRight from '../assets/corner-top-right.svg'
import decorMidLeft from '../assets/decor-mid-left.svg'
import decorMidRight from '../assets/decor-mid-right.svg'

function CornerDecor() {
  return (
    <div className="corner-decor-layer" aria-hidden="true">
      <img src={cornerTopLeft} alt="" className="corner-img corner-tl" />
      <img src={cornerTopRight} alt="" className="corner-img corner-tr" />
      <img src={decorMidLeft} alt="" className="corner-img side-img side-ml" />
      <img src={decorMidRight} alt="" className="corner-img side-img side-mr" />
      <img src={cornerBottomLeft} alt="" className="corner-img corner-bl" />
      <img src={cornerBottomRight} alt="" className="corner-img corner-br" />
    </div>
  )
}

export default CornerDecor
