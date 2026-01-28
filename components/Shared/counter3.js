import React, { Component } from 'react';
import { Col } from 'reactstrap';
import CountUp from 'react-countup';
import VisibilitySensor from 'react-visibility-sensor';

const style = {
  componentName: {},
  col: {},
  countup: {},
};

class Counter2 extends Component {
  state = {
    didViewCountUp: false
  };


  onVisibilityChange = isVisible => {
    if (isVisible) {
      this.setState({didViewCountUp: true});
    }
    else {
      this.setState({didViewCountUp: false});
    }
  }

    render() {
        return (
            <React.Fragment>
                {
                    this.props.counters.map((counter, key) =>
                            <Col md="3" xs="6" key={key} className="mt-4 pt-2">
                                <div className="counter-box text-center">
                                    <img src={counter.image} height="70" alt="" />
                                    <p className="h5 text-success mb-0 mt-3"><span className="counter-value">
                                    <VisibilitySensor onChange={this.onVisibilityChange} offset={{
                                              top:
                                                10
                                            }} delayedCall><CountUp className={style.countup} decimals={1} start={counter.start} end={this.state.didViewCountUp ? counter.value : counter.start}
                                                       duration={5} /></VisibilitySensor></span>{counter.postfix}</p>
                                    <p className="h6 counter-head">{counter.title}</p>
                                </div>
                            </Col>
                    )
                }
            </React.Fragment>
        );
    }
}

export default Counter2;
