import { Button, Card, Col, Form, Row, Spinner } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../store/store.tsx";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  addUser,
  clearSelectedUser,
  editUser,
  fetchUserDetails,
} from "./usersSlice.ts";
import type { UserRequest } from "./models/UserRequest.ts";
import { userResponseToRequestMapper } from "./models/UserMapper.ts";

const DEFAULT_USER_REQUEST: UserRequest = {
  name: "",
  email: "",
  gender: "",
  status: "",
};

export const UserForm = () => {
  const dispatch: AppDispatch = useDispatch();
  const user = useSelector((state: RootState) => state.users.selectedUser);

  const navigation = useNavigate();
  const { loading, error } = useSelector((state: RootState) => state.users);
  const { id } = useParams<{ id: string }>();
  const isEditMode = Boolean(id);

  const [userRequest, setUserRequest] =
    useState<UserRequest>(DEFAULT_USER_REQUEST);

  const [validated, setValidated] = useState(false);

  useEffect(() => {
    if (!id) {
      dispatch(clearSelectedUser());

      setUserRequest(DEFAULT_USER_REQUEST);
      return;
    }

    dispatch(fetchUserDetails(Number(id)));
  }, [id, dispatch]);

  useEffect(() => {
    if (!user) return;
    setUserRequest(userResponseToRequestMapper(user));
  }, [user]);

  const handleSubmit = async (event: React.SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    setValidated(true);
    if (!form.checkValidity()) {
      event.stopPropagation();
      return;
    }

    try {
      if (isEditMode) {
        await dispatch(
          editUser({ id: Number(id), user: userRequest }),
        ).unwrap();
      } else {
        await dispatch(addUser(userRequest)).unwrap();
      }
      navigation("/");
    } catch (error) {
      console.error("Error adding user:", error);
    }
  };

  return (
    <Card>
      <Card.Header>Manage user</Card.Header>
      <Card.Body className="position-relative">
        {loading && (
          <div
            className="position-absolute top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center bg-light bg-opacity-75"
            style={{ zIndex: 1050 }}>
            <Spinner animation="border" role="status">
              <span className="visually-hidden">Loading...</span>
            </Spinner>
          </div>
        )}
        <Form onSubmit={handleSubmit} noValidate validated={validated}>
          <Row className="mb-3">
            <Form.Group as={Col} controlId="formGridEmail">
              <Form.Label>Email</Form.Label>
              <Form.Control
                required
                type="email"
                placeholder="Enter email"
                value={userRequest.email}
                onChange={(event) =>
                  setUserRequest((current) => ({
                    ...current,
                    email: event?.target.value,
                  }))
                }
              />
              <Form.Control.Feedback type="invalid">
                Please enter a valid email
              </Form.Control.Feedback>
            </Form.Group>
            <Form.Group as={Col} controlId="formGridName">
              <Form.Label>Name</Form.Label>
              <Form.Control
                required
                type="text"
                placeholder="Enter name"
                value={userRequest.name}
                onChange={(event) =>
                  setUserRequest((current) => ({
                    ...current,
                    name: event?.target.value,
                  }))
                }
              />
              <Form.Control.Feedback type="invalid">
                Field is Required
              </Form.Control.Feedback>
            </Form.Group>
            <Form.Group as={Col} controlId="formGridGender">
              <Form.Label>Gender</Form.Label>
              <Form.Select
                required
                aria-label="Select gender"
                value={userRequest.gender}
                onChange={(event) =>
                  setUserRequest((current) => ({
                    ...current,
                    gender: event?.target.value,
                  }))
                }>
                <option value="">Select gender</option>
                <option value="female">Female</option>
                <option value="male">Male</option>
              </Form.Select>
              <Form.Control.Feedback type="invalid">
                Field is Required
              </Form.Control.Feedback>
            </Form.Group>
            <Form.Group as={Col} controlId="formGridStatus">
              <Form.Label>Status</Form.Label>
              <Form.Select
                required
                aria-label="Select status"
                value={userRequest.status}
                onChange={(event) =>
                  setUserRequest((current) => ({
                    ...current,
                    status: event?.target.value,
                  }))
                }>
                <option value="">Select status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </Form.Select>
              <Form.Control.Feedback type="invalid">
                Field is Required
              </Form.Control.Feedback>
            </Form.Group>
          </Row>

          <Button variant="primary" type="submit">
            Submit
          </Button>

          {error && <div className="alert alert-danger">{error}</div>}
        </Form>
      </Card.Body>
    </Card>
  );
};
