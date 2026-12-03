import Card from "../Carousel/Solution/Card";
import Container from "../common/Container/Container";
import DigitalManagement from "../../Assets/Images/Home/digital_management.png";

export function SolutionSection() {
    return (
        <section>
            <Container>
                <div>
                    {/* Small Heading */}
                    <div className="mb-4 inline-flex items-center gap-3 text-xs font-medium tracking-wide text-[#8D8D8D] sm:text-sm">
                        <span className="h-px w-6 bg-[#8D8D8D]" aria-hidden="true" />
                        <span>Solutions</span>
                    </div>

                    {/* Main Headline */}
                    <h2
                        id="hero-heading"
                        className="font-bold tracking-tight leading-[1.12] text-[35px] md:text-[45px] lg:text-[65px]"
                    >
                        <span className="block font-secondary bg-[linear-gradient(180deg,#000000_0%,#666666_100%)] bg-clip-text text-transparent]">
                            One, {" "}
                            <span className="bg-[linear-gradient(81.89deg,#107777_6.18%,#0AADAD_93.82%)] bg-clip-text text-transparent">
                                Platform {" "}
                            </span>
                            for Queue Management, <br className="hidden md:block" /> Appointment, & Customer Flow.
                        </span>
                    </h2>
                </div>
                <div>
                    <Card title="Digital Queue Management" description="Identify critical gaps across technical SEO, conte" image={DigitalManagement} />
                </div>
            </Container>
        </section>
    )
}