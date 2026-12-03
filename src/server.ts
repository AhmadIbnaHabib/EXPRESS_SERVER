const port = config.port
import app from "./app";
import config from "./config";


app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});