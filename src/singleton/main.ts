// 
import { AppConfigService } from "./AppConfigService";

const config1 = AppConfigService.getInstance("Acme Inc.", "Confidential");
const config2 = AppConfigService.getInstance("Another Corp", "Top Secret");

console.log(config1.companyName, config1.footer); // Acme Inc. Confidential
console.log(config2.companyName, config1.footer); // Acme Inc. Confidential
console.log(config1 === config2); // True

// const errorconf = new AppConfigService("err", "throow");  // We cant create an instance of AppConfigService