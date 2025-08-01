import { useState, useEffect } from "react";
import { NavLink as NavLinkRRD, Link, useLocation } from "react-router-dom";
import { PropTypes } from "prop-types";
import {
  Button,
  Card,
  CardHeader,
  CardBody,
  CardTitle,
  Collapse,
  DropdownMenu,
  DropdownItem,
  UncontrolledDropdown,
  DropdownToggle,
  FormGroup,
  Form,
  Input,
  InputGroupAddon,
  InputGroupText,
  InputGroup,
  Media,
  NavbarBrand,
  Navbar,
  NavItem,
  NavLink,
  Nav,
  Container,
  Row,
  Col,
} from "reactstrap";

const Sidebar = (props) => {
  const [collapseOpen, setCollapseOpen] = useState(false);
  const [isTransactionOpen, setIsTransactionOpen] = useState(false);
  const [isPump, setIsPumpOpen] = useState(false);
  const location = useLocation(); // Get location from React Router

  const activeRoute = (routeName) => {
    return location.pathname.indexOf(routeName) > -1 ? "active" : "";
  };

  const toggleCollapse = () => {
    setCollapseOpen(!collapseOpen);
  };

  const closeCollapse = () => {
    setCollapseOpen(false);
  };

  const toggleTransactionDropdown = () => {
    setIsTransactionOpen(!isTransactionOpen);
  };

  const togglepumpDropdown = () => {
    setIsPumpOpen(!isPump);
  };

  const createLinks = (routes) => {
    return routes.map((prop, key) => {
      return (
        <NavItem key={key}>
          <NavLink
            to={prop.layout + prop.path}
            tag={NavLinkRRD}
            onClick={closeCollapse}
            style={{ color: activeRoute(prop.path) ? "#008080" : "" }}
          >
            <i className={prop.icon} />
            {prop.name}
          </NavLink>
        </NavItem>
      );
    });
  };

  const { bgColor, routes, logo } = props;
  let navbarBrandProps;
  if (logo && logo.innerLink) {
    navbarBrandProps = {
      to: logo.innerLink,
      tag: Link,
    };
  } else if (logo && logo.outterLink) {
    navbarBrandProps = {
      href: logo.outterLink,
      target: "_blank",
    };
  }

  return (
    <Navbar
      className="navbar-vertical fixed-left navbar-light bg-white"
      expand="md"
      id="sidenav-main"
      style={{ backgroundColor: "#000000" }}
    >
      <Container fluid>
        <button
          className="navbar-toggler"
          type="button"
          onClick={toggleCollapse}
        >
          <span className="navbar-toggler-icon" />
        </button>
        {logo ? (
          <NavbarBrand className="pt-0" {...navbarBrandProps}>
            <img
              alt={logo.imgAlt}
              className="navbar-brand-img"
              src={logo.imgSrc}
            />
          </NavbarBrand>
        ) : null}
        <Nav className="align-items-center d-md-none">
          <UncontrolledDropdown nav>
            <DropdownToggle nav className="nav-link-icon">
              <i className="ni ni-bell-55" />
            </DropdownToggle>
            <DropdownMenu
              aria-labelledby="navbar-default_dropdown_1"
              className="dropdown-menu-arrow"
              right
            >
              <DropdownItem>Action</DropdownItem>
              <DropdownItem>Another action</DropdownItem>
              <DropdownItem divider />
              <DropdownItem>Something else here</DropdownItem>
            </DropdownMenu>
          </UncontrolledDropdown>
          <UncontrolledDropdown nav>
            <DropdownToggle nav>
              <Media className="align-items-center">
                <span className="avatar avatar-sm rounded-circle">
                  <img
                    alt="..."
                    src={require("../../assets/img/theme/team-1-800x800.jpg")}
                  />
                </span>
              </Media>
            </DropdownToggle>
            <DropdownMenu className="dropdown-menu-arrow" right>
              <DropdownItem className="noti-title" header tag="div">
                <h6 className="text-overflow m-0">Welcome!</h6>
              </DropdownItem>
              <DropdownItem to="/admin/user-profile" tag={Link}>
                <i className="ni ni-single-02" />
                <span>My profile</span>
              </DropdownItem>
              <DropdownItem to="/admin/notifications" tag={Link}>
                <i className="ni ni-calendar-grid-58" />
                <span>Notification</span>
              </DropdownItem>
              <DropdownItem to="/admin/settings" tag={Link}>
                <i className="ni ni-settings-gear-65" />
                <span>Settings</span>
              </DropdownItem>
              <DropdownItem to="/admin/support" tag={Link}>
                <i className="ni ni-support-16" />
                <span>Support</span>
              </DropdownItem>
              <DropdownItem divider />
              <DropdownItem href="#pablo" onClick={(e) => e.preventDefault()}>
                <i className="ni ni-user-run" />
                <span>Logout</span>
              </DropdownItem>
            </DropdownMenu>
          </UncontrolledDropdown>
        </Nav>
        <Collapse navbar isOpen={collapseOpen}>
          <div className="navbar-collapse-header d-md-none">
            <Row>
              {logo ? (
                <Col className="collapse-brand" xs="6">
                  {logo.innerLink ? (
                    <Link to={logo.innerLink}>
                      <img alt={logo.imgAlt} src={logo.imgSrc} />
                    </Link>
                  ) : (
                    <a href={logo.outterLink}>
                      <img alt={logo.imgAlt} src={logo.imgSrc} />
                    </a>
                  )}
                </Col>
              ) : null}
              <Col className="collapse-close" xs="6">
                <button
                  className="navbar-toggler"
                  type="button"
                  onClick={toggleCollapse}
                >
                  <span />
                  <span />
                </button>
              </Col>
            </Row>
          </div>
          <Form className="mt-4 mb-3 d-md-none">
            <InputGroup className="input-group-rounded input-group-merge">
              <Input
                aria-label="Search"
                className="form-control-rounded form-control-prepended"
                placeholder="Search"
                type="search"
              />
              <InputGroupAddon addonType="prepend">
                <InputGroupText>
                  <span className="fa fa-search" />
                </InputGroupText>
              </InputGroupAddon>
            </InputGroup>
          </Form>
          <Nav className="mb-md-3" navbar>
            <NavItem>
              <NavLink
                to="/admin/index"
                tag={NavLinkRRD}
                style={{ color: activeRoute("/index") ? "teal" : "" }}
              >
                <i className="ni ni-atom" />
                Dashboard
              </NavLink>
            </NavItem>
            <NavItem>
              <NavLink
                href="#"
                onClick={togglepumpDropdown}
                style={{
                  color:
                    activeRoute("/MomotoWalletTransact") ||
                    activeRoute("/WallettoMomoTransact") ||
                    activeRoute("/WallettoBankTransact") ||
                    activeRoute("/BanktoWalletTransact")
                      ? "#008080"
                      : "",
                }}
              >
                <i className="ni ni-money-coins" />
                Pump
                <i
                  className={`fa ${
                    isPump ? "fa-chevron-up" : "fa-chevron-down"
                  }`}
                  style={{ marginLeft: "10px" }}
                />
              </NavLink>
              <Collapse isOpen={isPump}>
                <Nav vertical>
                  <NavItem>
                    <NavLink
                      to="/admin/MomotoWalletTransact"
                      tag={NavLinkRRD}
                      style={{
                        color: activeRoute("/MomotoWalletTransact") ? "#008080" : "",
                        paddingLeft: "20px",
                      }}
                    >
                      Shift Management
                    </NavLink>
                  </NavItem>
                  
                 
                </Nav>
              </Collapse>
            </NavItem>

            <NavItem>
              <NavLink
                to="/admin/branchesTable"
                tag={NavLinkRRD}
                style={{ color: activeRoute("/branchesTable") ? "#008080" : "" }}
              >
                <i className="ni ni-building" />
                Fuel Request
              </NavLink>
            </NavItem>
            <NavItem>
              <NavLink
                href="#"
                onClick={toggleTransactionDropdown}
                style={{
                  color:
                    activeRoute("/MomotoWalletTransact") ||
                    activeRoute("/WallettoMomoTransact") ||
                    activeRoute("/WallettoBankTransact") ||
                    activeRoute("/BanktoWalletTransact")
                      ? "#008080"
                      : "",
                }}
              >
                <i className="ni ni-money-coins" />
                Fuel Logs
                <i
                  className={`fa ${
                    isTransactionOpen ? "fa-chevron-up" : "fa-chevron-down"
                  }`}
                  style={{ marginLeft: "10px" }}
                />
              </NavLink>
              <Collapse isOpen={isTransactionOpen}>
                <Nav vertical>
                  <NavItem>
                    <NavLink
                      to="/admin/MomotoWalletTransact"
                      tag={NavLinkRRD}
                      style={{
                        color: activeRoute("/MomotoWalletTransact") ? "#008080" : "",
                        paddingLeft: "20px",
                      }}
                    >
                      Momo to Wallet
                    </NavLink>
                  </NavItem>
                  <NavItem>
                    <NavLink
                      to="/admin/WallettoMomoTransact"
                      tag={NavLinkRRD}
                      style={{
                        color: activeRoute("/WallettoMomoTransact") ? "#008080" : "",
                        paddingLeft: "20px",
                      }}
                    >
                      Wallet to Momo
                    </NavLink>
                  </NavItem>
                  <NavItem>
                    <NavLink
                      to="/admin/WallettoBankTransact"
                      tag={NavLinkRRD}
                      style={{
                        color: activeRoute("/WallettoBankTransact") ? "#008080" : "",
                        paddingLeft: "20px",
                      }}
                    >
                      Wallet to Bank
                    </NavLink>
                  </NavItem>
                  <NavItem>
                    <NavLink
                      to="/admin/BanktoWalletTransact"
                      tag={NavLinkRRD}
                      style={{
                        color: activeRoute("/BanktoWalletTransact") ? "#008080" : "",
                        paddingLeft: "20px",
                      }}
                    >
                      Bank to Wallet
                    </NavLink>
                  </NavItem>
                </Nav>
              </Collapse>
            </NavItem>
            <NavItem>
              <NavLink
                to="/admin/StatementTables"
                tag={NavLinkRRD}
                style={{ color: activeRoute("/StatementTables") ? "#008080" : "" }}
              >
                <i className="ni ni-books" />
                Wet Stock
              </NavLink>
            </NavItem>
            <NavItem>
              <NavLink
                to="/admin/maintenance"
                tag={NavLinkRRD}
                style={{ color: activeRoute("/maintenance") ? "#008080" : "" }}
              >
                <i className="ni ni-settings" />
                Maintenance
              </NavLink>
            </NavItem>

            <NavItem>
              <NavLink
                to=""
                tag={NavLinkRRD}
                style={{ color: activeRoute("/reports") ? "#008080" : "" }}
              >
                <i className="ni ni-key-25" />
                Security
              </NavLink>
            </NavItem>

            <NavItem>
              <NavLink
                to="/admin/reports"
                tag={NavLinkRRD}
                style={{ color: activeRoute("/reports") ? "#008080" : "" }}
              >
                <i className="ni ni-book-bookmark" />
                Reports
              </NavLink>
            </NavItem>
            <NavItem>
              <NavLink
                to="/admin/user-profile"
                tag={NavLinkRRD}
                style={{ color: activeRoute("/user-profile") ? "#008080" : "" }}
              >
                <i className="ni ni-single-02" />
                Profile
              </NavLink>
            </NavItem>
            <NavItem>
              <NavLink
                to="/admin/icons"
                tag={NavLinkRRD}
                style={{ color: activeRoute("/settings") ? "#008080" : "" }}
              >
                <i className="ni ni-settings-gear-65" />
                Settings
              </NavLink>
            </NavItem>
          </Nav>
          <hr className="my-3" />
          <h6 className="navbar-heading text-muted">Documentation</h6>
          <Nav className="mb-md-3" navbar>
            <NavItem>
              <NavLink
                href="https://example.com/terms"
                style={{ color: activeRoute("/terms") ? "#008080" : "" }}
              >
                <i className="ni ni-spaceship" />
                Terms & Conditions
              </NavLink>
            </NavItem>
            <NavItem>
              <NavLink
                href="https://example.com/privacy"
                style={{ color: activeRoute("/privacy") ? "#008080" : "" }}
              >
                <i className="ni ni-palette" />
                Privacy Policy
              </NavLink>
            </NavItem>
            <NavItem>
              <NavLink
                href="https://www.aoholdings.net"
                style={{ color: activeRoute("/aoholdings") ? "#008080" : "" }}
              >
                <i className="ni ni-ui-04" />
                www.aoholdings.net
              </NavLink>
            </NavItem>
          </Nav>
          <Nav className="mb-md-3" navbar>
            <NavItem>
              <NavLink
                to="/auth/login"
                tag={NavLinkRRD}
                style={{ color: activeRoute("/auth/login") ? "#008080" : "" }}
              >
                <i className="ni ni-user-run" />
                Logout
              </NavLink>
              <h6 className="navbar-heading text-muted">...... AO HOLDINGS v.0.0.1.......</h6>
            </NavItem>
          </Nav>
        </Collapse>
      </Container>
    </Navbar>
  );
};

Sidebar.defaultProps = {
  routes: [{}],
};

Sidebar.propTypes = {
  routes: PropTypes.arrayOf(PropTypes.object),
  logo: PropTypes.shape({
    innerLink: PropTypes.string,
    outterLink: PropTypes.string,
    imgSrc: PropTypes.string.isRequired,
    imgAlt: PropTypes.string.isRequired,
  }),
};

export default Sidebar;