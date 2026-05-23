import cookie from "js-cookie";

function Logout() {
    try {
        cookie.remove("token");
        alert("Logout Successful");
        window.location.href = "/";

    } catch (e) {

    }
}

export default Logout;