import React, { Component } from 'react';
import { Col } from 'reactstrap';
import CountUp from 'react-countup';

class CounterBox extends Component {
    render() {
        if (!this.props.counters || !Array.isArray(this.props.counters)) {
            return null;
        }
        
        // Filter out counters that don't have meaningful data (end is 0 or falsy, or no title)
        const validCounters = this.props.counters.filter(counter => {
            // Check if end is a valid number > 0
            const hasValue = counter.end !== undefined && counter.end !== null && Number(counter.end) > 0;
            // Check if title exists and is not empty
            const hasTitle = counter.title && String(counter.title).trim() !== "";
            return hasValue && hasTitle;
        });
        
        if (validCounters.length === 0) {
            return null;
        }
        
        return (
            <React.Fragment>
                {validCounters.map((counter, key) =>
                    <Col md={4} key={counter.id || key} className="mt-4 pt-2">
                        <div className="counter-box text-center px-lg-4 card features fea-primary rounded p-4 bg-light position-relative overflow-hidden border-0 card cases-box d-flex" style={{flexDirection: "row"}}>
                            {counter.icon && <i className={counter.icon+" icon text-center rounded-pill text-primary mr-1 mt-1 "} ></i>}
                            <div className="">
                              <h2 className="mb-0 text-primary display-4"><span className="counter-value">
                                  <CountUp end={counter.end} duration={8} />
                              </span>{counter.postFix || ""}</h2>
                              {counter.type && counter.type.trim() !== "" && <h5 className="text-primary font-italic counter-head mb-0">{counter.type}</h5>}
                              {counter.title && <h5 className="counter-head mb-0">{counter.title}</h5>}
                              {counter.desc && counter.desc.trim() !== "" && <p className="text-muted mb-0">{counter.desc}</p>}
                            </div>
                        </div>
                    </Col>
                )}
            </React.Fragment>
        );
    }
}

export default CounterBox;
