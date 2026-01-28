import React from "react";
import { Container, Row } from "reactstrap";


class Thumb extends React.Component {
  constructor(props) {
    super(props);
  this.state = {
    loading: false,
    thumb: "/"+this.props.file,
  };
  }
  componentWillReceiveProps(nextProps) {
    if (!nextProps.file) { return; }
    if(typeof nextProps.file == "string") {
      this.setState({ loading: false, thumb: "/"+nextProps.file });
    }
    else {

    this.setState({ loading: true }, () => {
            
        let reader = new FileReader();

        reader.onloadend = () => {
          this.setState({ loading: false, thumb: reader.result });
        };
        if(typeof nextProps.file.name == "string") {
        reader.readAsDataURL(nextProps.file); }

      });
    }
  }

  render() {
    const { file } = this.props;
    const { loading, thumb } = this.state;

    if (!file) { return null; }

    if (loading) { return <p>loading...</p>; }

    return (<img src={thumb}
      alt={file.name}
      className="img-thumbnail mt-2"
      height={200}
      width={200}  />);
  }
}

export default Thumb
