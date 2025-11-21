import React, { useState } from 'react'
import Modal from "react-bootstrap/Modal";
import { Button } from "react-bootstrap";

const Notification = () => {
  const [showNotification, setShowNotification] = useState(false);
  const [notifications, setNotifications] = useState([]);

  const handleNotificationOpen = () => setShowNotification(true);
  const handleNotificationClose = () => setShowNotification(false);

  const markAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  return (
    <>
      <Button variant="primary" onClick={handleNotificationOpen}>
        Show Notifications
      </Button>

      <Modal show={showNotification} onHide={handleNotificationClose} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title>
            Notifications
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {notifications.length > 0 ? (
            notifications.map(({ id, message, timestamp, read }) => (
              <div
                key={id}
                className={`notification-item p-3 rounded shadow-sm ${read ? 'bg-light' : 'bg-white'}`}
                style={{ borderLeft: `4px solid ${read ? '#ccc' : '#007bff'}` }}
              >
                <div style={{ fontWeight: read ? '400' : '500' }}>{message}</div>
                <small className="text-muted">{timestamp.toLocaleString()}</small>
                <div className="mt-2">
                  {!read && (
                    <Button size="sm" variant="link" onClick={() => markAsRead(id)}>
                      Mark as Read
                    </Button>
                  )}
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-muted">No notifications available</p>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleNotificationClose}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};


export default Notification
