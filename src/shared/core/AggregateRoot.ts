
import { Entity } from "@src/shared/core/Entity";

export abstract class AggregateRoot<T> extends Entity<T> {
  // Domain Events Logic could go here
  /*
  private _domainEvents: IDomainEvent[] = [];
  get domainEvents(): IDomainEvent[] {
    return this._domainEvents;
  }
  protected addDomainEvent(domainEvent: IDomainEvent): void {
      //...
  }
  */
}
