
import {
    Badge,
    Card,
    CardHeader,
    CardFooter,
    DropdownMenu,
    DropdownItem,
    UncontrolledDropdown,
    DropdownToggle,
    Media,
    Pagination,
    PaginationItem,
    PaginationLink,
    Progress,
    Table,
    Container,
    Row,
    UncontrolledTooltip,
    Input
  } from "reactstrap";
  // core components
  import Header from "components/Headers/Header.js";
import UserHeader from "components/Headers/UserHeader";
import TableHeader from "components/Headers/tableHeader";
  
  const StatementTables = () => {
    const headerStyle = {
        background: '#003366', // Solid blue color
        paddingBottom: '8rem',
        paddingTop: '5rem',
        paddingTop: 'calc(5rem + 1.5vh)', // Adjust for responsive design
      };
    
    return (
      <>
       <TableHeader/>
        {/* <Header /> */}
        {/* Page content */}
        <Container className="mt--7" fluid>
          {/* Table */}
          <Row>
            <div className="col">
              <Card className="shadow">
                <CardHeader className="border-0">
                <div className="d-flex justify-content-between align-items-center">
    <h2 className="mb-0" style={{ color: '#003366' }}>STATEMENT TABLE</h2>
    <Input
      type="text"
      className="form-control"
      placeholder="Search Transaction..."
      style={{ maxWidth: '300px' }}
    />
  </div></CardHeader>
                <Table className="align-items-center table-flush" responsive>
                  <thead className="thead-light">
                    <tr>
                      <th scope="col">Transaction ID</th>
                      <th scope="col">Date & Time</th>
                      <th scope="col">Transaction Type</th>
                      <th scope="col">Amount</th>
                      <th scope="col">Balance</th>
                      <th scope="col">Account Number</th>
                      <th scope="col">Status</th>
                      <th scope="col" />
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">
                        <Media className="align-items-center">
                          {/* <a
                            className="avatar rounded-circle mr-3"
                            href="#pablo"
                            onClick={(e) => e.preventDefault()}
                          > */}
                           
                          {/* </a> */}
                          <Media>
                            <span className="mb-0 text-sm">
                              Tid-120838019207140
                            </span>
                          </Media>
                        </Media>
                      </th>
                      <td>2024-12-04</td>
                      <td>Receive</td>
                      
                      <td>$2,500 USD</td>
                      <td>$7,500 USD</td>
                      <td>05321234576</td>
                      <td>
                        <Badge color="" className="badge-dot mr-4">
                          <i className="bg-warning" />
                          pending
                        </Badge>
                      </td>
                      {/* <td>
                        <div className="d-flex align-items-center">
                          <span className="mr-2">60%</span>
                          <div>
                            <Progress
                              max="100"
                              value="60"
                              barClassName="bg-danger"
                            />
                          </div>
                        </div>
                      </td> */}
                      {/* <td className="text-right">
                        <UncontrolledDropdown>
                          <DropdownToggle
                            className="btn-icon-only text-light"
                            href="#pablo"
                            role="button"
                            size="sm"
                            color=""
                            onClick={(e) => e.preventDefault()}
                          >
                            <i className="fas fa-ellipsis-v" />
                          </DropdownToggle>
                          <DropdownMenu className="dropdown-menu-arrow" right>
                            <DropdownItem
                              href="#pablo"
                              onClick={(e) => e.preventDefault()}
                            >
                              Action
                            </DropdownItem>
                            <DropdownItem
                              href="#pablo"
                              onClick={(e) => e.preventDefault()}
                            >
                              Another action
                            </DropdownItem>
                            <DropdownItem
                              href="#pablo"
                              onClick={(e) => e.preventDefault()}
                            >
                              Something else here
                            </DropdownItem>
                          </DropdownMenu>
                        </UncontrolledDropdown>
                      </td> */}
                    </tr>
                    <tr>
                      <th scope="row">
                        
                          {/* <a
                            className="avatar rounded-circle mr-3"
                            href="#pablo"
                            onClick={(e) => e.preventDefault()}
                          > */}
                           
                          {/* </a> */}
                         
                            <span className="mb-0 text-sm">
                              Tid-120838019207140
                            </span>
                          
                      </th>
                      <td>2024-12-04</td>
                      <td>Receive</td>
                      
                      <td>$2,500 USD</td>
                      <td>$7,500 USD</td>
                      <td>05321234576</td>
                      <td>
                        <Badge color="" className="badge-dot mr-4">
                          <i className="bg-warning" />
                          pending
                        </Badge>
                      </td>
                      {/* <td>
                        <div className="d-flex align-items-center">
                          <span className="mr-2">60%</span>
                          <div>
                            <Progress
                              max="100"
                              value="60"
                              barClassName="bg-danger"
                            />
                          </div>
                        </div>
                      </td> */}
                      {/* <td className="text-right">
                        <UncontrolledDropdown>
                          <DropdownToggle
                            className="btn-icon-only text-light"
                            href="#pablo"
                            role="button"
                            size="sm"
                            color=""
                            onClick={(e) => e.preventDefault()}
                          >
                            <i className="fas fa-ellipsis-v" />
                          </DropdownToggle>
                          <DropdownMenu className="dropdown-menu-arrow" right>
                            <DropdownItem
                              href="#pablo"
                              onClick={(e) => e.preventDefault()}
                            >
                              Action
                            </DropdownItem>
                            <DropdownItem
                              href="#pablo"
                              onClick={(e) => e.preventDefault()}
                            >
                              Another action
                            </DropdownItem>
                            <DropdownItem
                              href="#pablo"
                              onClick={(e) => e.preventDefault()}
                            >
                              Something else here
                            </DropdownItem>
                          </DropdownMenu>
                        </UncontrolledDropdown>
                      </td> */}
                    </tr>
                    <tr>
                      <th scope="row">
                        <Media className="align-items-center">
                          {/* <a
                            className="avatar rounded-circle mr-3"
                            href="#pablo"
                            onClick={(e) => e.preventDefault()}
                          > */}
                           
                          {/* </a> */}
                          <Media>
                            <span className="mb-0 text-sm">
                              Tid-120838019207140
                            </span>
                          </Media>
                        </Media>
                      </th>
                      <td>2024-12-04</td>
                      <td>Receive</td>
                      <td>$2,500 USD</td>
                      <td>$7,500 USD</td>
                      <td>05321234576</td>
                      <td>
                        <Badge color="" className="badge-dot mr-4">
                          <i className="bg-warning" />
                          pending
                        </Badge>
                      </td>
                    
                    </tr>
                    <tr>
                      <th scope="row">
                        <Media className="align-items-center">
                          {/* <a
                            className="avatar rounded-circle mr-3"
                            href="#pablo"
                            onClick={(e) => e.preventDefault()}
                          > */}
                           
                          {/* </a> */}
                          <Media>
                            <span className="mb-0 text-sm">
                              Tid-120838019207140
                            </span>
                          </Media>
                        </Media>
                      </th>
                      <td>2024-12-04</td>
                      <td>Receive</td>
                      <td>$2,500 USD</td>
                      <td>$7,500 USD</td>
                      <td>05321234576</td>
                      <td>
                        <Badge color="" className="badge-dot mr-4">
                          <i className="bg-warning" />
                          pending
                        </Badge>
                      </td>
                    
                    </tr>

                    <tr>
                      <th scope="row">
                        <Media className="align-items-center">
                          {/* <a
                            className="avatar rounded-circle mr-3"
                            href="#pablo"
                            onClick={(e) => e.preventDefault()}
                          > */}
                           
                          {/* </a> */}
                          <Media>
                            <span className="mb-0 text-sm">
                              Tid-120838019207140
                            </span>
                          </Media>
                        </Media>
                      </th>
                      <td>2024-12-04</td>
                      <td>Receive</td>
                      <td>$2,500 USD</td>
                      <td>$7,500 USD</td>
                      <td>05321234576</td>
                      <td>
                        <Badge color="" className="badge-dot mr-4">
                          <i className="bg-warning" />
                          pending
                        </Badge>
                      </td>
                    
                    </tr>

                    <tr>
                      <th scope="row">
                        <Media className="align-items-center">
                          {/* <a
                            className="avatar rounded-circle mr-3"
                            href="#pablo"
                            onClick={(e) => e.preventDefault()}
                          > */}
                           
                          {/* </a> */}
                          <Media>
                            <span className="mb-0 text-sm">
                              Tid-120838019207140
                            </span>
                          </Media>
                        </Media>
                      </th>
                      <td>2024-12-04</td>
                      <td>Receive</td>
                      <td>$2,500 USD</td>
                      <td>$7,500 USD</td>
                      <td>05321234576</td>
                      <td>
                        <Badge color="" className="badge-dot mr-4">
                          <i className="bg-warning" />
                          pending
                        </Badge>
                      </td>
                    
                    </tr>

                    <tr>
                      <th scope="row">
                        <Media className="align-items-center">
                          {/* <a
                            className="avatar rounded-circle mr-3"
                            href="#pablo"
                            onClick={(e) => e.preventDefault()}
                          > */}
                           
                          {/* </a> */}
                          <Media>
                            <span className="mb-0 text-sm">
                              Tid-120838019207140
                            </span>
                          </Media>
                        </Media>
                      </th>
                      <td>2024-12-04</td>
                      <td>Receive</td>
                      <td>$2,500 USD</td>
                      <td>$7,500 USD</td>
                      <td>05321234576</td>
                      <td>
                        <Badge color="" className="badge-dot mr-4">
                          <i className="bg-warning" />
                          pending
                        </Badge>
                      </td>
                    
                    </tr>

                    <tr>
                      <th scope="row">
                        <Media className="align-items-center">
                          {/* <a
                            className="avatar rounded-circle mr-3"
                            href="#pablo"
                            onClick={(e) => e.preventDefault()}
                          > */}
                           
                          {/* </a> */}
                          <Media>
                            <span className="mb-0 text-sm">
                              Tid-120838019207140
                            </span>
                          </Media>
                        </Media>
                      </th>
                      <td>2024-12-04</td>
                      <td>Receive</td>
                      <td>$2,500 USD</td>
                      <td>$7,500 USD</td>
                      <td>05321234576</td>
                      <td>
                        <Badge color="" className="badge-dot mr-4">
                          <i className="bg-warning" />
                          pending
                        </Badge>
                      </td>
                    
                    </tr>
                    <tr>
                      <th scope="row">
                        <Media className="align-items-center">
                          {/* <a
                            className="avatar rounded-circle mr-3"
                            href="#pablo"
                            onClick={(e) => e.preventDefault()}
                          > */}
                           
                          {/* </a> */}
                          <Media>
                            <span className="mb-0 text-sm">
                              Tid-120838019207140
                            </span>
                          </Media>
                        </Media>
                      </th>
                      <td>2024-12-04</td>
                      <td>Receive</td>
                      <td>$2,500 USD</td>
                      <td>$7,500 USD</td>
                      <td>05321234576</td>
                      <td>
                        <Badge color="" className="badge-dot mr-4">
                          <i className="bg-warning" />
                          pending
                        </Badge>
                      </td>
                    
                    </tr>
                    <tr>
                      <th scope="row">
                        <Media className="align-items-center">
                          {/* <a
                            className="avatar rounded-circle mr-3"
                            href="#pablo"
                            onClick={(e) => e.preventDefault()}
                          > */}
                           
                          {/* </a> */}
                          <Media>
                            <span className="mb-0 text-sm">
                              Tid-120838019207140
                            </span>
                          </Media>
                        </Media>
                      </th>
                      <td>2024-12-04</td>
                      <td>Receive</td>
                      <td>$2,500 USD</td>
                      <td>$7,500 USD</td>
                      <td>05321234576</td>
                      <td>
                        <Badge color="" className="badge-dot mr-4">
                          <i className="bg-warning" />
                          pending
                        </Badge>
                      </td>
                    
                    </tr>
                    <tr>
                      <th scope="row">
                        <Media className="align-items-center">
                          {/* <a
                            className="avatar rounded-circle mr-3"
                            href="#pablo"
                            onClick={(e) => e.preventDefault()}
                          > */}
                           
                          {/* </a> */}
                          <Media>
                            <span className="mb-0 text-sm">
                              Tid-120838019207140
                            </span>
                          </Media>
                        </Media>
                      </th>
                      <td>2024-12-04</td>
                      <td>Receive</td>
                      <td>$2,500 USD</td>
                      <td>$7,500 USD</td>
                      <td>05321234576</td>
                      <td>
                        <Badge color="" className="badge-dot mr-4">
                          <i className="bg-warning" />
                          pending
                        </Badge>
                      </td>
                    
                    </tr>
                  </tbody>
                </Table>
                <CardFooter className="py-4">
                  <nav aria-label="...">
                    <Pagination
                      className="pagination justify-content-end mb-0"
                      listClassName="justify-content-end mb-0"
                    >
                      <PaginationItem className="disabled">
                        <PaginationLink
                          href="#pablo"
                          onClick={(e) => e.preventDefault()}
                          tabIndex="-1"
                        >
                          <i className="fas fa-angle-left" />
                          <span className="sr-only">Previous</span>
                        </PaginationLink>
                      </PaginationItem>
                      <PaginationItem className="active">
                        <PaginationLink
                          href="#pablo"
                          onClick={(e) => e.preventDefault()}
                        >
                          1
                        </PaginationLink>
                      </PaginationItem>
                      <PaginationItem>
                        <PaginationLink
                          href="#pablo"
                          onClick={(e) => e.preventDefault()}
                        >
                          2 <span className="sr-only">(current)</span>
                        </PaginationLink>
                      </PaginationItem>
                      <PaginationItem>
                        <PaginationLink
                          href="#pablo"
                          onClick={(e) => e.preventDefault()}
                        >
                          3
                        </PaginationLink>
                      </PaginationItem>
                      <PaginationItem>
                        <PaginationLink
                          href="#pablo"
                          onClick={(e) => e.preventDefault()}
                        >
                          <i className="fas fa-angle-right" />
                          <span className="sr-only">Next</span>
                        </PaginationLink>
                      </PaginationItem>
                    </Pagination>
                  </nav>
                </CardFooter>
              </Card>
            </div>
          </Row>
          {/* Dark table */}
         
        </Container>
      </>
    );
  };
  
  export default StatementTables;
  