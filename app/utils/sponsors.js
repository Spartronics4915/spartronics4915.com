export const LogoSize = {
    Large: 1,
    Medium: 2,
    Small: 3,
    Text: 4,
}

class Sponsor {
    constructor(size, name, url, logo) {
        this.size = size
        this.name = name
        this.url = url
        this.logo = logo
    }
}

export const sponsors = [
    new Sponsor(LogoSize.Large, "the place where i spend far too much time", "https://www.chiefdelphi.com/", "https://www.chiefdelphi.com/uploads/default/original/3X/a/5/a5263dd13ccf0bf6153a13dd661b2798ba519392.png"),
    new Sponsor(LogoSize.Medium, "i love team 47", "https://www.chiefdelphi.com/", "https://www.chiefdelphi.com/uploads/default/original/3X/a/5/a5263dd13ccf0bf6153a13dd661b2798ba519392.png"),
    new Sponsor(LogoSize.Small, "cd", "https://www.chiefdelphi.com/", "https://www.chiefdelphi.com/uploads/default/original/3X/a/5/a5263dd13ccf0bf6153a13dd661b2798ba519392.png"),
    new Sponsor(LogoSize.Text, "Chief Delphi", "https://www.chiefdelphi.com/", "https://www.chiefdelphi.com/uploads/default/original/3X/a/5/a5263dd13ccf0bf6153a13dd661b2798ba519392.png")
]