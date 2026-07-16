class DashboardController {
    static index(req, res) {
        res.render("pages/dashboard/user", {
            title: "Dashboard",
            user: req.session.user
        });
    }
}

module.exports = DashboardController;