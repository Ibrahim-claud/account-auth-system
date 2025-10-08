import FormContainer from "../components/FormContainer"
import { useState, useEffect } from "react"
import { Form, Button } from "react-bootstrap"
import { useDispatch, useSelector } from "react-redux"
import { Link, useNavigate } from "react-router-dom"
import { setCredentials } from "../slices/authSlice"
import { useUpdateUserMutation } from "../slices/usersApiSlice"
import { toast } from "react-toastify"
import Loader from "../components/Loader"
import { set } from "mongoose"

const ProfileScreen = () => {

    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    
    const dispatch = useDispatch()
    const navigate = useNavigate()
    
    const { userInfo } = useSelector((state) => state.auth)
    const [updateUser, { isLoading }] = useUpdateUserMutation()
    
    
    useEffect(() => {
        setName(userInfo.name)
        setEmail(userInfo.email)
         
     }, [ userInfo.name, userInfo.email ])
    
    
    const handleSubmit = async(e) => {
        e.preventDefault()

        if (password !== confirmPassword) {
          toast.error("Passwords do not match")
        } else {

            try {
                const res = await updateUser({ _id: userInfo._id, name, email, password }).unwrap()
                dispatch(setCredentials({ ...res }))
                toast.success("Profile Updated Successfully")
              } catch (err) {
                toast.error(err?.data?.message || err.error)
              }

        }
    
    }

  return (
    <>
     <FormContainer>
          <h1>Update Profile</h1>
    
          <Form onSubmit={handleSubmit}>
            {/*=== Name Field === */}
            <Form.Group controlId="name" className="mt-3">
              <Form.Label>Name</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </Form.Group>
    
            {/*=== Email Field === */}
            <Form.Group controlId="email" className="mt-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                placeholder="Enter email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </Form.Group>
    
            {/*=== Password Field === */}
            <Form.Group controlId="password" className="mt-3">
                <Form.Label>Password</Form.Label>
                <Form.Control
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
            </Form.Group>
    
            {/*=== Confirm Password Field === */}
            <Form.Group controlId="confirmPassword" className="mt-3">
                <Form.Label>Confirm Password</Form.Label>
                <Form.Control
                    type="password"
                    placeholder="Confirm Password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                />
            </Form.Group>
    
            {/*=== Loader === */}
            { isLoading && <Loader /> }
    
            {/*=== Submit Button === */}
            <Button variant="primary" type="submit" className="mt-4">
              Update Profile
            </Button>
    
            
          </Form>
        </FormContainer>
    
    </>
  )
}

export default ProfileScreen