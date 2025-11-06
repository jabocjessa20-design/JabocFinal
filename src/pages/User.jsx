import React, { useEffect, useState } from "react";
import { Breadcrumb, Row, Col, Button } from "react-bootstrap";
import UserTable from "../components/UserTable";
import UserModal from "../components/UserModal";
import axios from "axios";

const User = () => {
    const [show, setShow] = useState(false);
    const [listOfUser, setListOfUser] = useState([]);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    //API Call to backend (Get request)
    useEffect(() => {  
        axios
        .get("http://localhost:3005/api/User")
        .then((response) => {
            console.log(response.data);
            setListOfUser(response.data);
        })  
        .catch((error) => {
            console.error("Error fetching user:", error);
        }); 
    }, []);

    return (
        <div className="mx-3 my-3">
            <Breadcrumb>
        <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
        <Breadcrumb.Item active>User</Breadcrumb.Item>
        </Breadcrumb>

        <div className="mb-4">
            <h1>List of User</h1>
        </div>

        <Row>
            <Col md={{ span: 4, offsett: 8 }}>
            <div className="d-grid mb-3">
                <Button variant="success" onClick={handleShow}>
                    Add User
                </Button>
            </div>
            </Col>
        </Row>

        <UserTable data={listOfUser} />
        <UserModal show={show} handleClose={handleClose} />
        </div>
    );
};

export default User;