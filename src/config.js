import { config } from "dotenv"

config();

const Config = {
    PORT: parseInt(process.env.PORT || "0") || 3000,
    AUTH_ENABLED: parseInt(process.env.AUTH_ENABLED || "0"),
}

export default Config