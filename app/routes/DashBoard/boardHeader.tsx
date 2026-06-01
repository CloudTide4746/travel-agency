import Header from "~/components/Header";

function BoardHeader({user}: {
    user: { name?: string },
}) {
    return (
        <div className="flex justify-between items-center mb-6">
            <Header
                title={`Welcome ${user.name ? user.name : "Guest"}`}
                description="实时跟踪活动、趋势以及受欢迎的景点"
            />
        </div>
    );
}

export default BoardHeader;
