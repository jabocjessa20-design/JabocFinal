import React, { useEffect, useState } from "react";
import { Breadcrumb, Row, Col, Button } from "react-bootstrap";
import LikeTable from "../components/LikeTable";
import LikeModal from "../components/LikeModal";
import axios from "axios";

const Like = () => {
    const [show, setShow] = useState(false);
    const [listOfUser, setListOfUser] = useState([]);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    //API Call to backend (Get request)
    useEffect(() => {  
        axios
        .get("http://localhost:3005/api/like")
        .then((response) => {
            console.log(response.data);
            setListOfUser(response.data);
        })  
        .catch((error) => {
            console.error("Error fetching like:", error);
        }); 
    }, []);

    return (
        <div className="mx-3 my-3">
            <Breadcrumb>
        <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
        <Breadcrumb.Item active>Like</Breadcrumb.Item>
        </Breadcrumb>

        <div className="mb-4">
            <h1>List of Like</h1>
        </div>

        <Row>
            <Col md={{ span: 4, offsett: 8 }}>
            <div className="d-grid mb-3">
                <Button variant="success" onClick={handleShow}>
                    Add Like
                </Button>
            </div>
            </Col>
        </Row>

        <LikeTable data={listOfUser} />
        <LikeModal show={show} handleClose={handleClose} />
        </div>
    );
};

export default Like;

