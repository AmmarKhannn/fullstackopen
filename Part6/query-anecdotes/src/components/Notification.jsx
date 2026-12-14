import {useNotify} from '../NotificationContext'
const Notification=()=>{const {notification}=useNotify();if(!notification)return null;return <div className="notification" role="status" data-testid="notification">{notification}</div>}
export default Notification
