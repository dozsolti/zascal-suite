import { JSONExtended } from "zascal-suite-ui";

class Storage {
  async get(name: string) {
    const item = (await localStorage.getItem(name)) || null;
    return item
      ? Promise.resolve(JSONExtended.parse(item))
      : Promise.resolve(null);
  }
  async set(name: string, value: any) {
    localStorage.setItem(name, JSONExtended.stringify(value));
  }
  async del(name: string) {
    localStorage.removeItem(name);
  }
  clear() {
    localStorage.clear();
  }
}

const storage = new Storage();
export default storage;
