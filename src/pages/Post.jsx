import React, { useEffect, useState } from "react";
import { Breadcrumb, Row, Col, Button } from "react-bootstrap";
import PostTable from "../components/PostTable";
import PostModal from "../components/PostModal";
import axios from "axios";

const Post = () => {
    const [show, setShow] = useState(false);
    const [listOfUser, setListOfUser] = useState([]);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    //API Call to backend (Get request)
    useEffect(() => {  
        axios
        .get("http://localhost:3005/api/post")
        .then((response) => {
            console.log(response.data);
            setListOfUser(response.data);
        })  
        .catch((error) => {
            console.error("Error fetching post:", error);
        }); 
    }, []);

    return (
        <div className="mx-3 my-3">
            <Breadcrumb>
        <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
        <Breadcrumb.Item active>Post</Breadcrumb.Item>
        </Breadcrumb>

        <div className="mb-4">
            <h1>List of Post</h1>
        </div>

        <Row>
            <Col md={{ span: 4, offsett: 8 }}>
            <div className="d-grid mb-3">
                <Button variant="success" onClick={handleShow}>
                    Add Post
                </Button>
            </div>
            </Col>
        </Row>

        <PostTable data={listOfUser} />
        <PostModal show={show} handleClose={handleClose} />
        </div>
    );
};

export default Post;
