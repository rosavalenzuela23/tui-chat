import MenuController from '@features/menu/controller.js';
import Logger from '@packages/shared/utils/logger.js';

const menuLogger = new Logger('MENU');
const menuController = new MenuController(menuLogger);
menuController.show();
