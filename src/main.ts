import "./style.css";
import { TaskController } from "./components/conteroller/TaskController";
import { TaskModel } from "./components/model/TaskModel";
import { TaskView } from "./components/view/TaskView";
import { EventBroker } from "./components/events/EventBroker";

const broker = new EventBroker();
const model = new TaskModel(broker);
const controller = new TaskController(model);
const view = new TaskView(controller, model.eventBroker);

// Инициальное отображение
view.render(model.getTasks());
