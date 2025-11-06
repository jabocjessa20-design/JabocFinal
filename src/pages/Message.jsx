import React, { useEffect, useState } from "react";
import { Breadcrumb, Row, Col, Button } from "react-bootstrap";
import MessageTable from "../components/MessageTable";
import MessageModal from "../components/MessageModal";
import axios from "axios";

const Message = () => {
    const [show, setShow] = useState(false);
    const [listOfUser, setListOfUser] = useState([]);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    //API Call to backend (Get request)
    useEffect(() => {  
        axios
        .get("http://localhost:3005/api/message")
        .then((response) => {
            console.log(response.data);
            setListOfUser(response.data);
        })  
        .catch((error) => {
            console.error("Error fetching message:", error);
        }); 
    }, []);

    return (
        <div className="mx-3 my-3">
            <Breadcrumb>
        <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
        <Breadcrumb.Item active>Message</Breadcrumb.Item>
        </Breadcrumb>

        <div className="mb-4">
            <h1>List of Message</h1>
        </div>

        <Row>
            <Col md={{ span: 4, offsett: 8 }}>
            <div className="d-grid mb-3">
                <Button variant="success" onClick={handleShow}>
                    Add Message
                </Button>
            </div>
            </Col>
        </Row>

        <MessageTable data={listOfUser} />
        <MessageModal show={show} handleClose={handleClose} />
        </div>
    );
};

export default Message;

