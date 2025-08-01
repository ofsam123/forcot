import { Card, CardBody, CardTitle, Container, Row, Col } from "reactstrap";

const Header = () => {
  // Inline style for the gradient background
  const headerStyle = {
    background: '', // Solid blue color
    paddingBottom: '8rem',
    paddingTop: '5rem',
    paddingTop: 'calc(5rem + 1.5vh)', // Adjust for responsive design
  };

  return (
    <>
      <div className="header" style={headerStyle}>
        <Container fluid>
          <div className="header-body">
            {/* Card stats */}
            <Row>
              <Col lg="6" xl="3">
                <Card className="card-stats mb-4 mb-xl-0">
                  <CardBody>
                    <Row>
                      <div className="col">
                      <CardTitle
                       tag="h5"
                        className="text-uppercase"
                        style={{ color: 'teal' }} // Light teal (Bootstrap's `teal`-ish)
                          >
                        Total Fuel Dispensed
                            </CardTitle>
                        <span className="h2 font-weight-bold mb-0">
                        12,450 L
                        </span>
                      </div>
                      <Col className="col-auto">
                        <div className="ni ni-building" />
                      </Col>
                    </Row>
                    <p className="mt-3 mb-0 text-muted text-sm">
                      <span className="text-success mr-2">
                        <i className="fa fa-arrow-up" /> 3.48%
                      </span>
                      <span className="text-nowrap">Since last month</span>
                    </p>
                  </CardBody>
                </Card>
              </Col>
              <Col lg="6" xl="3">
                <Card className="card-stats mb-4 mb-xl-0">
                  <CardBody>
                    <Row>
                      <div className="col">
                        <CardTitle
                          tag="h5"
                          className="text-uppercase "
                          style={{ color: 'teal' }}
                        >
                          Fuel Cost This Month
                        </CardTitle>
                        <span className="h2 font-weight-bold mb-0">GHS 28,300</span>
                      </div>
                      <Col className="col-auto">
                        {/* <div className="ni ni-building" />*/}
                         <div className="ni ni-money-coins" /> 
                      </Col>
                    </Row> 
                    <p className="mt-3 mb-0 text-muted text-sm">
                      <span className="text-danger mr-2">
                        <i className="fas fa-arrow-down" /> 3.48%
                      </span>
                      <span className="text-nowrap">Since last week</span>
                    </p>
                  </CardBody>
                </Card>
              </Col>
              <Col lg="6" xl="3">
                <Card className="card-stats mb-4 mb-xl-0">
                  <CardBody>
                    <Row>
                      <div className="col">
                        <CardTitle
                          tag="h5"
                          className="text-uppercase "
                          style={{ color: 'teal' }}
                        >
                          Fuel Efficiency (Km/L or L/100Km)
                        </CardTitle>
                        <span className="h2 font-weight-bold mb-0">7.5 Km/L</span>
                      </div>
                      <Col className="col-auto">
                        <div className="ni ni-send" />
                      </Col>
                    </Row>
                    <p className="mt-3 mb-0 text-muted text-sm">
                      <span className="text-warning mr-2">
                        <i className="fas fa-arrow-down" /> 1.10%
                      </span>
                      <span className="text-nowrap">Since yesterday</span>
                    </p>
                  </CardBody>
                </Card>
              </Col>
              <Col lg="6" xl="3">
                <Card className="card-stats mb-4 mb-xl-0">
                  <CardBody>
                    <Row>
                      <div className="col">
                        <CardTitle
                          tag="h5"
                          className="text-uppercase "
                          style={{ color: 'teal' }}
                        >
                          Vehicles with High Consumption
                        </CardTitle>
                        <span className="h2 font-weight-bold mb-0">4</span>
                      </div>
                      <Col className="col-auto">
                        <div className="ni ni-delivery-fast" />
                      </Col>
                    </Row>
                    <p className="mt-3 mb-0 text-muted text-sm">
                      <span className="text-success mr-2">
                        <i className="fas fa-arrow-up" /> 12%
                      </span>
                      <span className="text-nowrap">Since last month</span>
                    </p>
                  </CardBody>
                </Card>
              </Col>
            </Row>
          </div>
        </Container>
      </div>
    </>
  );
};

export default Header;
