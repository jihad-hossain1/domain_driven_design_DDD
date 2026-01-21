import { randomUUID } from "crypto";

const isEntity = (v) => {
  return v instanceof Entity;
};

export class Entity {
  constructor(props, id) {
    this._id = id ? id : randomUUID();
    this.props = props;
  }

  get id() {
      return this._id;
  }

  equals(object) {
    if (object == null || object == undefined) {
      return false;
    }

    if (this === object) {
      return true;
    }

    if (!isEntity(object)) {
      return false;
    }

    return this._id === object._id;
  }
}
