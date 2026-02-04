// entidade principal do sistema

type ImageProps = {
    date: string,
    explanation: string,
    hdurl: string,
    media_type: string,
    service_version: string,
    title: string,
    url: string,
    copyright?: string,
};

export class Image {
    private props: ImageProps;
    constructor(data: ImageProps) {
        this.props = data;
    }
    
    get date() {return this.props.date};
    get explanation() {return this.props.explanation};
    get hdurl() {return this.props.hdurl};
    get media_type() {return this.props.media_type};
    get service_version() {return this.props.service_version};
    get title() {return this.props.title};
    get url() {return this.props.url};
    get copyright() {return this.props.copyright};

    public validate(): { valid: boolean; message?: string } {
        const { date, explanation, hdurl, title } = this.props;
        console.log("~validate: validando: ", this.props.title);
        if(!date || date.length === 0) return { valid: false, message: "Date is empty." };
        if(!explanation || explanation.length === 0) return { valid: false, message: "Explanation is empty." };
        if(!hdurl || hdurl.length === 0) return { valid: false, message: "Hdurl is empty." };
        if(!title || title.length === 0) return { valid: false, message: "Title is empty." };
        console.log("~validate: validado\n");
        return { valid: true };
    };

    public toJSON() {
        console.log("~toJSON: convertendo dados..");
        return {
            title: this.props.title,
            hdurl: this.props.hdurl,
            date: this.props.date,
            explanation: this.props.explanation,
            copyright: this.props.copyright || "No",
        }
    };
}