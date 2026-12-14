import React from 'react';
import './Notifications.css';
import attendanceIcon from '../assets/notif-attendance.svg';
import userAddIcon from '../assets/notif-user-add.svg';
import warningIcon from '../assets/notif-warning.svg';
import orderIcon from '../assets/notif-order.svg';

const notificationsData = [
  {
    id: 1,
    variant: 'green',
    icon: attendanceIcon,
    iconWidth: 50,
    iconHeight: 50,
    title: 'Attendance Recorded.',
    titleWidth: 274,
    text: 'Martina Elia attended "Morshedat" Troop meeting this week.',
    textWidth: 530,
    time: '2 minutes ago',
    timeWidth: 125,
  },
  {
    id: 2,
    variant: 'green',
    icon: userAddIcon,
    iconWidth: 61,
    iconHeight: 61,
    title: 'New Members',
    titleWidth: 177,
    text: 'New Member Added to Troop Kirollos Shenouda successfully added to "Zomra" troop by admin.',
    textWidth: 576,
    time: '1 day ago',
    timeWidth: 95,
  },
  {
    id: 3,
    variant: 'red',
    icon: warningIcon,
    iconWidth: 50,
    iconHeight: 50,
    title: 'You are Almost Ready.',
    titleWidth: 342,
    text: 'Your gear is 92% ready. Only missing: First Aid Kit Restock.',
    textWidth: 527,
    time: '2 days ago',
    timeWidth: 95,
  },
  {
    id: 4,
    variant: 'green',
    icon: orderIcon,
    iconWidth: 63,
    iconHeight: 63,
    title: 'Order Placed Successfully.',
    titleWidth: 342,
    text: 'Your order of 7 items for your Desert trip has been received. Total 1500 LE - On budget. Your order is being prepared now.',
    textWidth: 879,
    time: '2 days ago',
    timeWidth: 95,
  },
  {
    id: 5,
    variant: 'green',
    icon: userAddIcon,
    iconWidth: 61,
    iconHeight: 61,
    title: 'New Members',
    titleWidth: 177,
    text: 'New User Access Request Youssef Emad has requested to join the "Baraem" troop. Needs approval.',
    textWidth: 635,
    time: '3 days ago',
    timeWidth: 96,
  },
];

function Notifications() {
  return (
    <section className="notifications-page">
      <div className="notifications-container">
        <div className="notifications-header">
          <h1 className="notifications-title">Notifications</h1>
          <span className="notifications-badge">5</span>
        </div>

        <div className="notifications-list">
          {notificationsData.map((item) => (
            <article key={item.id} className="notification-card">
              <div
                className={`notification-ellipse ${
                  item.variant === 'red'
                    ? 'notification-ellipse--red'
                    : 'notification-ellipse--green'
                }`}
              >
                <img
                  src={item.icon}
                  alt={item.title}
                  width={item.iconWidth}
                  height={item.iconHeight}
                  className="notification-icon"
                />
              </div>

              <div className="notification-body">
                <h2
                  className="notification-card-title"
                  style={{ maxWidth: `${item.titleWidth}px` }}
                >
                  {item.title}
                </h2>
                <p
                  className="notification-card-text"
                  style={{ maxWidth: `${item.textWidth}px` }}
                >
                  {item.text}
                </p>
              </div>

              <span
                className="notification-time"
                style={{ width: `${item.timeWidth}px` }}
              >
                {item.time}
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Notifications;