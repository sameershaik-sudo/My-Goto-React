import {CoreConcept} from "./CoreConcept";
import {CORE_CONCEPTS} from "../data";

export function CoreConcepts() {
    return (
        <section id="core-concepts">
            <ul>
                {CORE_CONCEPTS.map((conceptItem) => { return <CoreConcept {...conceptItem} />})}
            </ul>
        </section>
    );
}