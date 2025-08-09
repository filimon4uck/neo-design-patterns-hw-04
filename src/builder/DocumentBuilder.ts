class DocumentClass {
    constructor(public header: string, public body: string, public footer: string) {

    }
    [Symbol.for('nodejs.util.inspect.custom')]() {
    return `=== ${this.header} ===\n\n${this.body}\n\n${this.footer}`;
  }
    
    }


export class DocumentBuilder {
    private header: string = "";
    private body: string = "";
    private footer: string = "";

    addHeader(header: string):this { 
        this.header = header
        return this
    }
    addBody(body: string):this { 
        this.body = body
        return this
    }
    addFooter(footer: string):this { 
        this.footer = footer
        return this
    }

    build():DocumentClass { 
        return new DocumentClass(
            this.header,
            this.body,
            this.footer
        )
    }

}