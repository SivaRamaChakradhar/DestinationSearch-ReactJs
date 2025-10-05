import './index.css'

import {Component} from 'react'

class DestinationItem extends Component {
  render() {
    const {destinationDetails} = this.props
    const {name, imgUrl} = destinationDetails
    return (
      <li className="list-card-container">
        <img className="image" src={imgUrl} alt={name} />
        <div className="text-left">
          <p className="heading">{name}</p>
        </div>
      </li>
    )
  }
}
export default DestinationItem
