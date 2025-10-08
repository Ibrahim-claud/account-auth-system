import { Nav, Navbar, Container, NavDropdown } from "react-bootstrap";
import { FaSignInAlt, FaSignOutAlt } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { useLogoutMutation } from "../slices/usersApiSlice";
import { clearCredentials } from "../slices/authSlice";


const Headers = () => {

  const { userInfo } = useSelector((state) => state.auth)

  const navigate = useNavigate()
  const dispatch = useDispatch()

  const [logoutApiCall] = useLogoutMutation()

  const logoutHandler = async () => {
    try {
      await logoutApiCall().unwrap()
      dispatch(clearCredentials())
      navigate('/')
    } catch (err) {
      console.log(err)
    }
  }



  return (
    <>
        <Navbar bg="dark" variant="dark" expand="lg">
          
            <Container>

            <Nav.Link as={Link} to='/'>
              <Navbar.Brand>Account</Navbar.Brand>  
            </Nav.Link>
            <Navbar.Toggle aria-controls="basic-navbar-nav" />

            <Navbar.Collapse id="basic-navbar-nav">
                <Nav className="ms-auto">
                  {  userInfo ? (
                    <>
                    <NavDropdown title={userInfo.name} id='username'>
                      <Container to='/profile'>
                        <NavDropdown.Item as={Link} to='/profile'>
                          Profile
                        </NavDropdown.Item>
                      </Container>
                      <NavDropdown.Item onClick={ logoutHandler }>
                          Logout
                      </NavDropdown.Item>
                    </NavDropdown>
                    </>
                  ) : ( 

                    <>
                    <Nav.Link as={Link} to='/login'>
                      <FaSignInAlt /> Login
                  </Nav.Link>

                  <Nav.Link as={Link} to='/register'>
                      <FaSignOutAlt /> Logout
                  </Nav.Link>
                    </>
                  )}
                  
                </Nav> 

            </Navbar.Collapse>

            </Container>
        </Navbar>
    
    </>
  )
}

export default Headers
