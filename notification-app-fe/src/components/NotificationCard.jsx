function NotificationCard({ notification, onRead }) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "8px",
        padding: "15px",
        marginBottom: "15px",
      }}
    >
      <pre>{JSON.stringify(notification, null, 2)}</pre>

      {!notification.read && (
        <button onClick={() => onRead(notification.id)}>
          Mark as Read
        </button>
      )}
    </div>
  );
}

export default NotificationCard;