import { useNotificationStore } from '../stores'
export default function Notification(){const notice=useNotificationStore(s=>s.notification);if(!notice)return null;return <div className={`notification ${notice.type}`}>{notice.message}</div>}
