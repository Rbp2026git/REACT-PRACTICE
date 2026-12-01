function ProfileCard ({user}) {
    return (
        <div>
            <p className="text-lg">{user.name}</p>
            <p className="text-sm text-slate-500">{user.role}</p>
        </div>
    )
}
export default ProfileCard;
