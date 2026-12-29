import type { CSSProperties } from "react";
import { FiMapPin } from "react-icons/fi";
import { shipmentDateFormatter, shipmentStatusInfo } from "../utils/shipmentStatusInfo";
import type { ShipmentEventResponse } from "../types/ShipmentTypes";


type ShipmentTimelineProps = {
    events: ShipmentEventResponse[];
};

function ShipmentTimeline({ events }: ShipmentTimelineProps) {
    // mais recente no topo, independente da ordem que a API mandar
    const sorted = [...events].sort(
        (a, b) => new Date(b.occurredAt).getTime() - new Date(a.occurredAt).getTime()
    );

    return (
        <ol className="timeline">
            {sorted.map((event, index) => {
                const { label, icon: Icon, tone } = shipmentStatusInfo[event.status];
                const isLatest = index === 0;

                return (
                    <li
                        key={event.id}
                        className={`timeline__item timeline__item--${tone}${isLatest ? " timeline__item--latest" : ""}`}
                        style={{ "--i": index } as CSSProperties}
                        aria-current={isLatest ? "step" : undefined}
                    >
                        <span className="timeline__marker" aria-hidden="true">
                            <Icon size={18} />
                        </span>

                        <div className="timeline__card">
                            <div className="timeline__header">
                                <h2 className="timeline__status">{label}</h2>
                                <time className="timeline__date" dateTime={event.occurredAt}>
                                    {shipmentDateFormatter.format(new Date(event.occurredAt))}
                                </time>
                            </div>

                            {event.description && (
                                <p className="timeline__description">{event.description}</p>
                            )}

                            {event.location && (
                                <p className="timeline__location">
                                    <FiMapPin size={12} aria-hidden="true" />
                                    {event.location}
                                </p>
                            )}
                        </div>
                    </li>
                );
            })}
        </ol>
    );
}

export default ShipmentTimeline;