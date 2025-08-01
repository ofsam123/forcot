import {
    Button,
    Card,
    CardHeader,
    CardBody,
    FormGroup,
    Form,
    Input,
    Container,
    Row,
    Col,
  } from "reactstrap";
  // core components
  import UserHeader from "components/Headers/UserHeader.js";
  
  import TableHeader from "components/Headers/tableHeader";
  const BanktoWalletTransact = () => {
    return (
      <>
        <TableHeader />
        {/* Page content */}
        <Container className="mt--7" fluid>
          <Row>
            <Col className="order-xl-2 mb-4 mb-xl-0" xl="3">
              <Card className="card-profile shadow">
                <Row className="justify-content-center">
                  <Col className="order-lg-2" lg="3"></Col>
                </Row>
  
                <CardBody className="pt-0 pt-md-4">
                  <div className="text-center">
                    <h3>List Of Favourite</h3>
                    <div className="h5 font-weight-300">
                      <i className="ni location_pin mr-2" />
                      34903245987654
                    </div>
  
                    <hr className="my-4" />
  
                    <a href="#pablo" onClick={(e) => e.preventDefault()}>
                      Show more
                    </a>
                  </div>
                </CardBody>
              </Card>
            </Col>
            <Col className="order-xl-1" xl="9">
              <Card className="bg-secondary shadow">
                <CardHeader className="bg-white border-0">
                  <Row className="align-items-center">
                    <Col xs="8">
                      <h3 className="mb-0">Receive Funds From BANK - WALLET</h3>
                    </Col>
                    <Col className="text-right" xs="4">
                      <Button
                        color="primary"
                        href="#pablo"
                        onClick={(e) => e.preventDefault()}
                        size="sm"
                      >
                        Save as Favourite
                      </Button>
                    </Col>
                  </Row>
                </CardHeader>
                <CardBody>
                  <Form>
                    <h6 className="heading-small text-muted mb-4">
                      Account information
                    </h6>
                    <div className="pl-lg-4">
                      <Row>
                        <Col lg="6">
                          <FormGroup>
                            <label
                              className="form-control-label"
                              htmlFor="input-network"
                            >
                              Select Bank
                            </label>
                            <Input
                              className="form-control-alternative"
                              type="select"
                              id="input-network"
                            >
                              <option>ECOBANK</option>
                              <option>GBC</option>
                              <option>STANDARD CHARTERED</option>
                              <option>GT BANK</option>
                              <option>FIDELITY BANK</option>
                              <option>STANBIC BANK</option>
                              <option>ZENITH BANK</option>
                              <option>CONSOLIDATED BANK</option>
                              <option>FIRST ATALANTIC</option>
                            </Input>
                          </FormGroup>
                        </Col>
                        {/* <Col lg="6">
                          <FormGroup>
                            <label
                              className="form-control-label"
                              htmlFor="input-email"
                            >
                              Mobile Number
                            </label>
                            <Input
                              className="form-control-alternative"
                              id="input-email"
                              placeholder="23309843753"
                              type="text"
                            />
                          </FormGroup>
                        </Col> */}
                      </Row>
                      <Row>
                        <Col lg="6">
                          <FormGroup>
                            <label
                              className="form-control-label"
                              htmlFor="input-amount"
                            >
                              Enter Amount
                            </label>
                            <Input
                              className="form-control-alternative"
                              id="input-amount"
                              placeholder="GHS "
                              type="text"
                            />
                          </FormGroup>
                        </Col>
                        <Col lg="6">
                          <FormGroup>
                            <label
                              className="form-control-label"
                              htmlFor="input-reason"
                            >
                              Reason/Reference
                            </label>
                            <Input
                              className="form-control-alternative"
                              id="input-reason"
                              placeholder="eg:"
                              type="text"
                            />
                          </FormGroup>
                        </Col>
                      </Row>
                    </div>
                    <hr className="my-4" />
                    <Button
                      className="float-right"
                      color="default"
                      href="#pablo"
                      onClick={(e) => e.preventDefault()}
                      size="sm"
                    >
                      Submit
                    </Button>
                  </Form>
                </CardBody>
              </Card>
            </Col>
          </Row>
        </Container>
      </>
    );
  };
  
  export default BanktoWalletTransact;
  