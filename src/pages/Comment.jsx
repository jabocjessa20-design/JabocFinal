import React, { useEffect, useState } from "react";
import { Breadcrumb, Row, Col, Button } from "react-bootstrap";
import CommentTable from "../components/CommentTable";
import CommentModal from "../components/CommentModal";
import axios from "axios";

const Comment = () => {
    const [show, setShow] = useState(false);
    const [listOfUser, setListOfUser] = useState([]);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    //API Call to backend (Get request)
    useEffect(() => {  
        axios
        .get("http://localhost:3005/api/comment")
        .then((response) => {
            console.log(response.data);
            setListOfUser(response.data);
        })  
        .catch((error) => {
            console.error("Error fetching comment:", error);
        }); 
    }, []);

    return (
        <div className="mx-3 my-3">
            <Breadcrumb>
        <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
        <Breadcrumb.Item active>Comment</Breadcrumb.Item>
        </Breadcrumb>

        <div className="mb-4">
            <h1>List of Comment</h1>
        </div>

        <Row>
            <Col md={{ span: 4, offsett: 8 }}>
            <div className="d-grid mb-3">
                <Button variant="success" onClick={handleShow}>
                    Add Comment
                </Button>
            </div>
            </Col>
        </Row>

        <CommentTable data={listOfUser} />
        <CommentModal show={show} handleClose={handleClose} />
        </div>
    );
};

export default Comment;

