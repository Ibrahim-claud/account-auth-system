import { useState, useEffect } from "react"
import FormContainer from "../components/FormContainer"
import { Link, useNavigate } from "react-router-dom"
import { Form, Col, Row, Button } from "react-bootstrap"
import { useDispatch, useSelector } from "react-redux"
import { useLoginMutation } from "../slices/usersApiSlice"
import { setCredentials } from "../slices/authSlice"
import { toast } from "react-toastify"
import Loader from "../components/Loader"

import { set } from "mongoose"

const Login = () => {

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const navigate = useNavigate()
    const dispatch = useDispatch()

    const [login, { isLoading }] = useLoginMutation()

    const { userInfo } = useSelector((state) => state.auth)

    useEffect(() => {
        if (userInfo) {
            navigate('/')
        }
    }, [navigate, userInfo])

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await login({ email, password }).unwrap()
            dispatch(setCredentials({...res}))
            navigate('/')
        } catch (err) {
            toast.error(err?.data?.message || err.error)
        }

        setEmail("")
        setPassword("")

    }

  return (
        <FormContainer>
            <h1>Login</h1>
            <Form onSubmit={handleSubmit}>
                {/*=== Email Field === */}
                <Form.Group controlId="email" className="mt-3">
                    <Form.Label>Email</Form.Label>
                    <Form.Control 
                        type="email" 
                        placeholder="Enter email" 
                        value={email} 
                        onChange={(e) => setEmail(e.target.value)} />
                </Form.Group>

                {/*=== Password Field === */}
                <Form.Group controlId="password" className="mt-3">
                    <Form.Label>Password</Form.Label>
                    <Form.Control 
                        type="password" 
                        placeholder="Password" 
                        value={password} 
                        onChange={(e) => setPassword(e.target.value)} />
                </Form.Group>

                {/*=== Loading Indicator === */}
                { isLoading && <Loader /> }

                {/*=== Submit Button === */}
                <Button variant="primary" type="submit" className="mt-4">
                    Submit
                </Button>

                <Row className="py-3">
                    <Col>
                        New User? <Link to="/register">Register</Link>
                    </Col>
                </Row>
            </Form>
        </FormContainer>
  )
}

export default Login