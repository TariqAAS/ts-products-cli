import { sequelize } from "./config/database";
import program from "./cli/commands";

const start = async () => {
  try {
    await sequelize.authenticate();
    console.log("DB connected");

    await sequelize.sync();

    program.parse(process.argv);
  } catch (error) {
    console.error(error);
  }
};

start();