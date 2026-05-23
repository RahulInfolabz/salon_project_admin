import cookie from "js-cookie";

function CheckToken() {
    try {

        let token = cookie.get("token");
        if (token) {
            return token;
        } else {
            return null;
        }

    } catch (e) {
        console.log(e);

    }
}

export default CheckToken;