import { useSelector, useDispatch } from "react-redux";
import type { AppDispatch, RootState } from "../../store/store.tsx";
import { useEffect, useState } from "react";
import { fetchUsers, removeUser } from "./usersSlice.ts";
import { Button, Card, Modal, Spinner, Table } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import type { UserResponse } from "./models/UserResponse.ts";

export const UserList = () => {
  const dispatch: AppDispatch = useDispatch();
  const navigate = useNavigate();

  const { users, loading, error } = useSelector(
    (state: RootState) => state.users,
  );

  const [showModal, setShowModal] = useState(false);
  const [userToDelete, setUserToDelete] = useState<UserResponse | null>(null);

  const genreMapper: Record<string, string> = {
    male: "Masculino",
    female: "Femenino",
  };

  const statusMapper: Record<string, string> = {
    active: "Active",
    inactive: "Inactive",
  };

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  if (error) {
    return <span>Error: {error}</span>;
  }

  const handleDelete = async (id: number) => {
    dispatch(removeUser(id));
    setShowModal(false);
  };

  const handleEdit = (id: number) => {
    navigate(`/edit/${id}`);
  };

  const handleShowDeleteModal = (user: UserResponse) => {
    setShowModal(true);
    setUserToDelete(user);
  };
  const handleCloseDeleteModal = () => {
    setShowModal(false);
    setUserToDelete(null);
  };

  return (
    <Card>
      <Card.Header>Users list</Card.Header>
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
        <Table striped bordered hover>
          <thead>
            <tr>
              <td>Id</td>
              <td>Email</td>
              <td>Name</td>
              <td>Gender</td>
              <td>Status</td>
              <td className="text-center">Acciones</td>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.email}</td>
                <td>{user.name}</td>
                <td>{genreMapper[user.gender]}</td>
                <td>{statusMapper[user.status]}</td>
                <td>
                  <div className="d-flex gap-2 justify-content-center">
                    <button
                      className="btn btn-sm btn-outline-primary"
                      onClick={() => handleEdit(user.id)}>
                      Editar
                    </button>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => handleShowDeleteModal(user)}>
                      Eliminar
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>

        <Modal
          size="lg"
          centered
          show={showModal}
          onHide={handleCloseDeleteModal}
          backdrop="static"
          keyboard={false}>
          <Modal.Header closeButton>
            <Modal.Title>Delete user</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            Are you sure you want to delete the user: {userToDelete?.name}?
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleCloseDeleteModal}>
              Close
            </Button>
            <Button
              variant="primary"
              onClick={() => handleDelete(userToDelete?.id ?? 0)}>
              Delete
            </Button>
          </Modal.Footer>
        </Modal>
      </Card.Body>
    </Card>
  );
};
