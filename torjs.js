// ========================
// DORKSEARCH PRO - ONION DIRECTORY
// Custom directory of Tor onion services with pagination.
// ========================

const CATEGORIES = {
  VPN: { label: "VPNs", icon: "fa-shield-alt" },
  PRIVACY: { label: "Privacy & Anonymity", icon: "fa-user-shield" },
  SECURITY: { label: "Security & Crypto", icon: "fa-key" },
  TOOLS: { label: "Utilities & Generators", icon: "fa-tools" },
  DEV: { label: "Code & Hosting", icon: "fa-code" },
  SEARCH: { label: "Search & Knowledge", icon: "fa-search" },
  LINUX: { label: "OS & Software", icon: "fa-linux" },
  COMMS: { label: "Collab & Comms", icon: "fa-envelope" },
  EMAIL: { label: "Email & Chat", icon: "fa-comments" },
  FORUMS: { label: "Forums & Social", icon: "fa-users" },
  BLOGS: { label: "Blogs & Media", icon: "fa-newspaper" },
  LEAKS: { label: "Leaks & Rights", icon: "fa-eye" },
  HOSTING: { label: "Hosting & Infra", icon: "fa-server" }
};

const onionData = [
  // ================= PAGE 1 =================
  // VPNs
  { page: 1, name: "Cryptostorm", cat: "VPN", scheme: "http",
    addr: "stormwayszuh4juycoy4kwoww5gvcu2c4tdtpkup667pdwe4qenzwayd.onion/",
    desc: "Privacy-focused VPN service." },
  { page: 1, name: "AirVPN", cat: "VPN", scheme: "http",
    addr: "airvpn3epnw2fnsbx5x2ppzjs6vxtdarldas7wjyqvhscj7x43fxylqd.onion/",
    desc: "VPN service based on OpenVPN and WireGuard." },
  { page: 1, name: "Mullvad VPN", cat: "VPN", scheme: "http",
    addr: "o54hon2e2vj6c7m3aqqu6uyece65by3vgoxxhlqlsvkmacw6a7m7kiad.onion/",
    desc: "Privacy-oriented VPN provider, reachable over Tor." },

  // Privacy & Anonymity
  { page: 1, name: "BrowsInfo", cat: "PRIVACY", scheme: "http",
    addr: "elfqv3zjfegus3bgg5d7pv62eqght4h6sl6yjjhe7kjpi2s56bzgk2yd.onion/binfo_check_anonymity.php",
    desc: "Browser anonymity check tool." },
  { page: 1, name: "Skynet Anonymous Ecology", cat: "PRIVACY", scheme: "http",
    addr: "skynet2hexb7hiqz3yr5tllpocyvy5my7vyioj7vhvaleoulem72okid.onion:81/",
    desc: "Anonymous ecology and resources portal." },
  { page: 1, name: "KYCnot.me", cat: "PRIVACY", scheme: "http",
    addr: "kycnotmezdiftahfmc34pqbpicxlnx3jbf5p7jypge7gdvduu7i6qjqd.onion/",
    desc: "Directory of non-KYC crypto exchanges and services." },
  { page: 1, name: "sms4sats", cat: "PRIVACY", scheme: "http",
    addr: "sms4sat6y7lkq4vscloomatwyj33cfeddukkvujo2hkdqtmyi465spid.onion/",
    desc: "Receive SMS verifications paid with Bitcoin Lightning." },
  { page: 1, name: "CrySP", cat: "PRIVACY", scheme: "http",
    addr: "uwcryspionvholmkfxoqt2xns5mvnct34ytacugxtqpqrnka2oqm6kqd.onion/",
    desc: "Cryptography, Security, and Privacy resources." },
  { page: 1, name: "PrivacyDev", cat: "PRIVACY", scheme: "http",
    addr: "g4c3eya4clenolymqbpgwz3q3tawoxw56yhzk4vugqrl6dtu3ejvhjid.onion/",
    desc: "Privacy-friendly frontends and open-source services." },
  { page: 1, name: "Right to privacy", cat: "PRIVACY", scheme: "http",
    addr: "gg6zxtreajiijztyy5g6bt5o6l3qu32nrg7eulyemlhxwwl6enk6ghad.onion/",
    desc: "Advocacy and resources on the right to privacy." },
  { page: 1, name: "TOSBack", cat: "PRIVACY", scheme: "http",
    addr: "xkp3bueakhnea3hw4t4izybudyysnoc4jt746z7555mpv2w4p73ihhyd.onion/",
    desc: "Tracks changes in online terms of service and privacy policies." },
  { page: 1, name: "Have I Been Pwned?", cat: "PRIVACY", scheme: "http",
    addr: "pwneduufdnxe3dvfwvnzlv5rt4xbfaepc6rw5pajekuwqxe32uivkyyd.onion/",
    desc: "Check if your email or phone is in a data breach." },

  // Security & Crypto
  { page: 1, name: "XMR node", cat: "SECURITY", scheme: "http",
    addr: "livk2fpdv4xjnjrbxfz2tw3ptogqacn2dwfzxbxr3srinryxrcewemid.onion/",
    desc: "Monero (XMR) remote node over Tor." },
  { page: 1, name: "XMR directory", cat: "SECURITY", scheme: "http",
    addr: "crrqkbf5yhx3yz7cf5wa25bw74nuzks5fr6lb76ctmrbgv7jtp2e33ad.onion/",
    desc: "Directory of Monero (XMR) resources and nodes." },
  { page: 1, name: "keys.openpgp.org", cat: "SECURITY", scheme: "http",
    addr: "zkaan2xfbuxia2wpf7ofnkbz6r5zdbbvxbunvp5g2iebopbfc4iqmbad.onion/",
    desc: "Verifying OpenPGP keyserver." },
  { page: 1, name: "DarkNet OpenGPG key server", cat: "SECURITY", scheme: "http",
    addr: "6wnticdnlmwhzxvlnghsotr6qrfudpteawkt4gaow2edgajzt65dlqid.onion:11371/",
    desc: "OpenPGP key server over Tor." },
  { page: 1, name: "Dead Drop", cat: "SECURITY", scheme: "http",
    addr: "67pwjmdrwq7a7b2j3opm3ht7nqfey5gmtpufk65h6akrga7qasctk2ad.onion/",
    desc: "Anonymous file and message drop service." },

  // Utilities & Generators
  { page: 1, name: "Fake ID Generator", cat: "TOOLS", scheme: "http",
    addr: "elfqv3zjfegus3bgg5d7pv62eqght4h6sl6yjjhe7kjpi2s56bzgk2yd.onion/fakeid.php",
    desc: "Generates random fictional identities for privacy testing." },
  { page: 1, name: "tc", cat: "TOOLS", scheme: "http",
    addr: "r4f5fajp2oiuhjqyass3nogu55sivxnc42fnwankiynf6o5jpno6exad.onion/tc.html",
    desc: "Web utility hosted on Tor." },
  { page: 1, name: "SimplyTranslate 1", cat: "TOOLS", scheme: "http",
    addr: "xxtbwyb5z5bdvy2f6l2yquu5qilgkjeewno4qfknvb3lkg3nmoklitid.onion/",
    desc: "Privacy-friendly frontend for translation services (mirror 1)." },
  { page: 1, name: "SimplyTranslate 2", cat: "TOOLS", scheme: "http",
    addr: "fmgp3rg56ng6mtb5gvu5hgzwwdyzgkmnanettwnmbnueues7ndw2fkyd.onion/",
    desc: "Privacy-friendly frontend for translation services (mirror 2)." },
  { page: 1, name: "Correct Horse Battery Stable", cat: "TOOLS", scheme: "http",
    addr: "correct2qlofpg4tjz5m7zh73lxtl7xrt2eqj27m6vzoyoqyw4d4pgyd.onion/",
    desc: "Passphrase generator based on the XKCD method." },
  { page: 1, name: "Elf Qrin's Hidden Lab", cat: "TOOLS", scheme: "http",
    addr: "elfqv3zjfegus3bgg5d7pv62eqght4h6sl6yjjhe7kjpi2s56bzgk2yd.onion/",
    desc: "Collection of privacy tools, generators, and scripts." },
  { page: 1, name: "PasswordFox", cat: "TOOLS", scheme: "http",
    addr: "juwdm7jkgihsb6ii6dfvg5wyqvfaw43sksgsyoh6ewylhevgqabfwjid.onion/",
    desc: "Password utility and generator." },
  { page: 1, name: "Password Fox", cat: "TOOLS", scheme: "http",
    addr: "passfoxyz6w6x6rk2j7kmvrlpa5o7n25mwe7wu6pr6v3lb62tzkqgcad.onion/",
    desc: "Password generation and management tool." },
  { page: 1, name: "Name generator", cat: "TOOLS", scheme: "http",
    addr: "agnuezlvxprtgow6gbcwnii5j3xczqs2pqh2xrxb2qahmzs6mr75nnid.onion/",
    desc: "Random name generator." },
  { page: 1, name: "Secure password generator", cat: "TOOLS", scheme: "http",
    addr: "password2fofn6xamqgltp6il66zg3smsr2426qlmvucjufkpbbazmad.onion/",
    desc: "Generates strong random passwords." },

  // Code & Hosting
  { page: 1, name: "Darktea", cat: "DEV", scheme: "http",
    addr: "it7otdanqu7ktntxzm427cba6i53w6wlanlh23v5i3siqmos47pzhvyd.onion/",
    desc: "Self-hosted Git service (Gitea instance)." },
  { page: 1, name: "Forgejo", cat: "DEV", scheme: "http",
    addr: "qt5vr747phiq55ubqip4hflmpygzl374mum2zbyqdxg6sqbngmzlqhid.onion/",
    desc: "Lightweight software forge and Git hosting." },
  { page: 1, name: "Gogs", cat: "DEV", scheme: "http",
    addr: "xdhbqaloeg5bid3tzjpllhnxisdguz34xtoc7qegnmh3essuesfdyqid.onion/",
    desc: "Self-hosted Git service instance." },
  { page: 1, name: "git.dotya.ml", cat: "DEV", scheme: "http",
    addr: "2crftbzxbcoqolvzreaaeyrod5qwycayef55gxgzgfcpqlaxrnh3kkqd.onion/",
    desc: "Git repository hosting service." },
  { page: 1, name: "Sizeof(cat)", cat: "DEV", scheme: "http",
    addr: "sizeofaex6zgovemvemn2g3jfmgujievmxxxbcgnbrnmgcjcjpiiprqd.onion/",
    desc: "Tech blog and programming resources." },
  { page: 1, name: "Layerweb", cat: "DEV", scheme: "http",
    addr: "layerwei4c7zszjpezw2nmmpissihrqetku3pq74evboalm2uw4rl7ad.onion/",
    desc: "Web services and hosting on Tor." },

  // Search & Knowledge
  { page: 1, name: "Wikipedia 1", cat: "SEARCH", scheme: "http",
    addr: "tdx37ew3oke5rxn3yi5r5665ka7ozvehnd4xmnjxxdvqorias2nyl4qd.onion/",
    desc: "Wikipedia mirror over Tor (mirror 1)." },
  { page: 1, name: "Wikipedia 2", cat: "SEARCH", scheme: "http",
    addr: "ybgg2evrcdz37y2qes23ff3wjqjdn33tthgoagi76vhxytu4mpxiz5qd.onion/",
    desc: "Wikipedia mirror over Tor (mirror 2)." },
  { page: 1, name: "MetaGer", cat: "SEARCH", scheme: "http",
    addr: "metagerv65pwclop2rsfzg4jwowpavpwd6grhhlvdgsswvo6ii4akgyd.onion/",
    desc: "Privacy-protecting metasearch engine." },
  { page: 1, name: "Scribe", cat: "SEARCH", scheme: "http",
    addr: "3xejtix5tkneqclwbcuqi2mysi3bqp6qv2b3jwp466itjzjjptiwhdqd.onion/",
    desc: "Alternative lightweight frontend for Medium." },
  { page: 1, name: "Vern", cat: "SEARCH", scheme: "http",
    addr: "vernccvbvyi5qhfzyqengccj7lkove6bjot2xhh5kajhwvidqafczrad.onion/",
    desc: "Community-run privacy services and search tools." },
  { page: 1, name: "The Free Heaven Project", cat: "SEARCH", scheme: "http",
    addr: "7fa6xlti5joarlmkuhjaifa47ukgcwz6tfndgax45ocyn4rixm632jid.onion/",
    desc: "Digital library and open knowledge archive." },

  // OS & Software
  { page: 1, name: "Debian", cat: "LINUX", scheme: "http",
    addr: "5ekxbftvqg26oir5wle3p27ax3wksbxcecnm6oemju7bjra2pn26s3qd.onion/",
    desc: "Official Debian repositories and resources over Tor." },
  { page: 1, name: "Debdeltas", cat: "LINUX", scheme: "http",
    addr: "h3zfg7pvbedsteur5ruyvku7p7bvmx3tws7m5uxnes53cu6xaiscubyd.onion/",
    desc: "Debian delta packages service over Tor." },

  // Collab & Comms
  { page: 1, name: "CryptPad", cat: "COMMS", scheme: "http",
    addr: "jatqcuw3s2earcfzphl224ua3i7j2n76vid4vegguiaaavr5z46q4aad.onion/",
    desc: "End-to-end encrypted collaborative office suite." },
  { page: 1, name: "Disroot", cat: "COMMS", scheme: "http",
    addr: "j4dhkkrfv66no3miwc7dv22cytk4rcjlsv6yqsjxgcnkswxqlbjuh2qd.onion/",
    desc: "Online services platform focused on freedom, privacy, and federation." },

  // ================= PAGE 2 =================
  // Blogs & Media
  { page: 2, name: "Thunder's place", cat: "BLOGS", scheme: "http",
    addr: "thunders6laqvmiv4owofv6pdnogxrdg44j3jzqnq2upblzswwqd25id.onion/", desc: "Tor hidden service." },
  { page: 2, name: "1st North Carolina Regiment of Cavalry", cat: "BLOGS", scheme: "http",
    addr: "ifd4xykxta2fhswhzyb4dlprfrb5tqh6fcqwxhnlhac243o5shjurwqd.onion/", desc: "Tor hidden service." },
  { page: 2, name: "An untitled blog", cat: "BLOGS", scheme: "http",
    addr: "natetcpfw5nrvukszupzetfmraziq2x2odbe72va6fhcc6urfmk2f7ad.onion/", desc: "Personal blog on Tor." },
  { page: 2, name: "The Girl in the Matrix tells you the Truth about yourself", cat: "BLOGS", scheme: "http",
    addr: "cv7tfiw2ob53v47pcuvmzdbeex2hioxq5xeqq44pgfohjy7j4ao3pnid.onion/", desc: "Personal site / blog." },
  { page: 2, name: "Private Blog", cat: "BLOGS", scheme: "http",
    addr: "gbmtm42mfpzi5amzop5x3o345ogqu4j3ldurh6leek7izknjik7uf2qd.onion/", desc: "Private blog on Tor." },
  { page: 2, name: "The Bright Void", cat: "BLOGS", scheme: "http",
    addr: "tbvoid52fwy65zebevfejwmhhqclxqvv6voazhye2khdmvr5ee3r27id.onion/", desc: "Blog / personal site." },
  { page: 2, name: "bellingcat", cat: "BLOGS", scheme: "http",
    addr: "bellcatmbguthn3age23lrbseln2lryzv3mt7whis7ktjw4qrestbzad.onion/", desc: "Investigative journalism & OSINT." },
  { page: 2, name: "NatureVault", cat: "BLOGS", scheme: "http",
    addr: "naturetome2v7rpsvy4ba3cve35y6llpfcpomvj4bwbrgz472e47bjyd.onion/", desc: "Archive and resources." },
  { page: 2, name: "Apocalypse Prepping", cat: "BLOGS", scheme: "http",
    addr: "prepiitrg6np4tggcag4dk4juqvppsqitsvnwuobouwkwl2drlsex5qd.onion/", desc: "Preparedness guides & resources." },
  { page: 2, name: "Psychonaut Wiki", cat: "SEARCH", scheme: "http",
    addr: "vvedndyt433kopnhv6vejxnut54y5752vpxshjaqmj7ftwiu6quiv2ad.onion/wiki/Main_Page", desc: "Community wiki mirror on Tor." },

  // Email & Chat
  { page: 2, name: "Email", cat: "EMAIL", scheme: "http",
    addr: "zqktlwiuavvvqqt4ybvgvi7tyo4hjl5xgfuvpdf6otjiycgwqbym2qad.onion/wiki/Email", desc: "Email directory & wiki page." },
  { page: 2, name: "Mail2Tor", cat: "EMAIL", scheme: "http",
    addr: "mail2torjgmxgexntbrmhvgluavhj7ouul5yar6ylbvjkxwqf6ixkwyd.onion/", desc: "Anonymous webmail service." },
  { page: 2, name: "Elude.in", cat: "EMAIL", scheme: "http",
    addr: "eludemailxhnqzfmxehy3bk5guyhlxbunfyhkcksv4gvx6d3wcf6smad.onion/", desc: "Privacy-focused email service." },
  { page: 2, name: "TorBox", cat: "EMAIL", scheme: "http",
    addr: "torbox36ijlcevujx7mjb4oiusvwgvmue7jfn2cvutwa6kl6to3uyqad.onion/", desc: "Anonymous Tor mailbox service." },
  { page: 2, name: "CTemplar", cat: "EMAIL", scheme: "http",
    addr: "ctemplarpizuduxk3fkwrieizstx33kg5chlvrh37nz73pv5smsvl6ad.onion/", desc: "Encrypted email service." },
  { page: 2, name: "AltAddress", cat: "EMAIL", scheme: "http",
    addr: "tp7mtouwvggdlm73vimqkuq7727a4ebrv4vf4cnk6lfg4fatxa6p2ryd.onion/", desc: "Alternative email address service." },
  { page: 2, name: "KeyBase", cat: "EMAIL", scheme: "http",
    addr: "keybase5wmilwokqirssclfnsqrjdsi7jdir5wy7y7iu3tanwmtp6oid.onion/", desc: "Encrypted chat & identity directory." },
  { page: 2, name: "Black Hat Chat", cat: "EMAIL", scheme: "http",
    addr: "blkhatjxlrvc5aevqzz5t6kxldayog6jlx5h7glnu44euzongl4fh5ad.onion/", desc: "Tor chat platform." },
  { page: 2, name: "GoTor Messenger", cat: "EMAIL", scheme: "http",
    addr: "z6ycoocwa5kzs22kut3dr7j5xvrs76i4n2fdunpen2gxhc6cyewlmjqd.onion/", desc: "Tor messaging service." },
  { page: 2, name: "TorMail", cat: "EMAIL", scheme: "http",
    addr: "tormailpout6wplxlrkkhjj2ra7bmqaij5iptdmhhnnep3r6f27m2yid.onion/", desc: "Anonymous email over Tor." },
  { page: 2, name: "DNMX", cat: "EMAIL", scheme: "http",
    addr: "dnmxjaitaiafwmss2lx7tbs5bv66l7vjdmb5mtb3yqpxqhk3it5zivad.onion/", desc: "Darknet email service." },
  { page: 2, name: "ChatTor", cat: "EMAIL", scheme: "http",
    addr: "chatorcvcl25nskltysozugy36pplnrwpbgwovh6mbwwzy2bzgq2hkyd.onion/", desc: "Tor chat room service." },
  { page: 2, name: "Cock.li", cat: "EMAIL", scheme: "http",
    addr: "rurcblzhmdk22kttfkel2zduhyu3r6to7knyc7wiorzrx5gw4c3lftad.onion/", desc: "Email service onion mirror." },
  { page: 2, name: "Onion Mail", cat: "EMAIL", scheme: "http",
    addr: "pflujznptk5lmuf6xwadfqy6nffykdvahfbljh7liljailjbxrgvhfid.onion/", desc: "Anonymous encrypted email." },
  { page: 2, name: "Systemli.org", cat: "EMAIL", scheme: "http",
    addr: "7sk2kov2xwx6cbc32phynrifegg6pklmzs7luwcggtzrnlsolxxuyfyd.onion/", desc: "Activist tech collective & email." },
  { page: 2, name: "Secret mail", cat: "EMAIL", scheme: "http",
    addr: "2nxpboa3ya52j5au4gxwkdt4nxoh5g4y4f3tuqedlza46y35jmv6doid.onion/", desc: "Private email service." },
  { page: 2, name: "SecTor.City", cat: "EMAIL", scheme: "http",
    addr: "sector2nyjrxphgrj3cvnueanomz4trvgyxofvu3cexltoxuegtlmzid.onion/", desc: "Privacy email & chat." },
  { page: 2, name: "Hobe", cat: "EMAIL", scheme: "http",
    addr: "ovhcd6qhuz22bid42pw7unwfqf7i55rghb5x62q4kxchjnk2gz2ot6id.onion/", desc: "Tor messaging/service." },
  { page: 2, name: "Adamant", cat: "EMAIL", scheme: "http",
    addr: "adamant6457join2rxdkr2y7iqatar7n4n72lordxeknj435i4cjhpyd.onion/", desc: "Decentralized anonymous messenger." },
  { page: 2, name: "Cwtch", cat: "EMAIL", scheme: "http",
    addr: "cwtchim3z2gdsyb27acfc26lup5aqbegjrjsqulzrnkuoalq5h4gmcid.onion/", desc: "Decentralized privacy-preserving messaging." },
  { page: 2, name: "Priv8", cat: "EMAIL", scheme: "http",
    addr: "privateebalzynbbjeysb3u6n3wabkhnhjqvjpva7jorb47fw6j2b7yd.onion/", desc: "Private communications." },
  { page: 2, name: "SimpleX chat", cat: "EMAIL", scheme: "http",
    addr: "isdb4l77sjqoy2qq7ipum6x3at6hyn3jmxfx4zdhc72ufbmuq4ilwkqd.onion/", desc: "Messenger without user identifiers." },
  { page: 2, name: "Ajax Chat", cat: "EMAIL", scheme: "http",
    addr: "j6l3wwvrusgfslvlkz6u74byfua4j7mietelurm6uwurtmhxodv6mtqd.onion/", desc: "Web-based Tor chat." },
  { page: 2, name: "JabJab.de", cat: "EMAIL", scheme: "http",
    addr: "jabjabdea2eewo3gzfurscj2sjqgddptwumlxi3wur57rzf5itje2rid.onion/", desc: "XMPP/Jabber server over Tor." },
  { page: 2, name: "bitemail.net", cat: "EMAIL", scheme: "http",
    addr: "shsaarrdrvbmvkn3jo2swe6gysfykorovfwibenhqa6ilsztg3yzpiyd.onion/", desc: "Tor email service." },
  { page: 2, name: "Cockmail", cat: "EMAIL", scheme: "http",
    addr: "xdkriz6cn2avvcr2vks5lvvtmfojz2ohjzj4fhyuka55mvljeso2ztqd.onion/", desc: "Email service on Tor." },
  { page: 2, name: "csemail", cat: "EMAIL", scheme: "http",
    addr: "csmail3thcskmzvjicww3qdkvrhb6pb5s7zjqtb3gdst6guby2stsiqd.onion/", desc: "Email service on Tor." },
  { page: 2, name: "CyberFear", cat: "EMAIL", scheme: "http",
    addr: "cyberfe3gvh7cvq2nhuqtaghjxebhcnqafnfvalwvq6mxrinep7m7xqd.onion/", desc: "Anonymous email service." },
  { page: 2, name: "espiv.net", cat: "EMAIL", scheme: "http",
    addr: "srbvwe22f6cx4otcskfuzduo2is2xuqmcjfcgbza6yvs4ic2dzbabkqd.onion/", desc: "Tech collective & email." },
  { page: 2, name: "MailBuddy", cat: "EMAIL", scheme: "http",
    addr: "ed4ivea276i66ne6ca67h22ozp6yjsg553wpeozh34b5qqvnjh7yuiyd.onion/", desc: "Tor webmail service." },
  { page: 2, name: "MailCity", cat: "EMAIL", scheme: "http",
    addr: "mailcityi5k7ccf2cepjnqrroxtjrx2veaeiafda5dclognvutz22xid.onion/", desc: "Tor email provider." },
  { page: 2, name: "Morke", cat: "EMAIL", scheme: "http",
    addr: "6n5nbusxgyw46juqo3nt5v4zuivdbc7mzm74wlhg7arggetaui4yp4id.onion/", desc: "Private email service." },
  { page: 2, name: "System.li", cat: "EMAIL", scheme: "http",
    addr: "llqiiswupgezsco4ux47cco3bxsaihbss5c3piefv6bhvpgfofyk7kad.onion/", desc: "Systemli onion mirror." },
  { page: 2, name: "TempMai.Plus", cat: "EMAIL", scheme: "http",
    addr: "tempmail4gi5qfqzjs2bxo3wf6eurpelxmior6ohzq5vw7aeay67wiyd.onion/", desc: "Temporary disposable email." },
  { page: 2, name: "Underworld Email", cat: "EMAIL", scheme: "http",
    addr: "fozdean5ayswi6jtseg2fgyysqt3dskoosmoc6gnqia4dxwxiuvg3oad.onion/", desc: "Tor email service." },
  { page: 2, name: "unknown", cat: "EMAIL", scheme: "http",
    addr: "fi6p22ee2paf5ghglvstr3qyx67cgw3gle56exwmbdrx24pv3krl2uqd.onion/", desc: "Tor email/service." },
  { page: 2, name: "unteh4", cat: "EMAIL", scheme: "http",
    addr: "rzgqupvabqs5f5ckzfv4mbzhzhkoiawor4rukcp3jivmln7tcnv7xbqd.onion/", desc: "Tor service." },
  { page: 2, name: "walajo", cat: "EMAIL", scheme: "http",
    addr: "h3sznixdufwql7dwfrvtlrk5eqlkovr2baiujrxq477xhy32e6niepad.onion/", desc: "Tor service." },
  { page: 2, name: "winston", cat: "EMAIL", scheme: "http",
    addr: "qeb7davo4tnjkf3bk3rxy4qkbbe7wfga26kz24qyxmt3tmckt2kk3zyd.onion/", desc: "Tor service." },
  { page: 2, name: "xyrasoru", cat: "EMAIL", scheme: "http",
    addr: "ygtgpwxfhp7bpggqvjunbeulfxcmgfby4yrh3tlbtpvtwfkpajiw4hqd.onion/", desc: "Tor service." },
  { page: 2, name: "Bentham", cat: "EMAIL", scheme: "http",
    addr: "hi3ftg6fgasaquw6c3itzif4lc2upj5fanccoctd5p7xrgrsq7wjnoqd.onion/", desc: "Tor service." },
  { page: 2, name: "Adunanza", cat: "EMAIL", scheme: "http",
    addr: "j3bv7g27oramhbxxuv6gl3dcyfmf44qnvju3offdyrap7hurfprq74qd.onion/", desc: "Tor service." },
  { page: 2, name: "Disobey", cat: "EMAIL", scheme: "http",
    addr: "a5dkbvgakon2lxmauleiizkv6i3s36wp6w3i32a3buc4xmtdnbttmryd.onion/", desc: "Tor service." },
  { page: 2, name: "Dozaru", cat: "EMAIL", scheme: "http",
    addr: "eot3almpracnkz7gz3r5yr3qaymngqsrmvbica2shw5zuc52az2gxoqd.onion/", desc: "Tor service." },
  { page: 2, name: "ecwoequ", cat: "EMAIL", scheme: "http",
    addr: "4zgh4wbaim7bvgdn3imza2xllmsjua4q33uovmu3pp2kasfarx3cqvad.onion/", desc: "Tor service." },
  { page: 2, name: "mes3hacklad", cat: "EMAIL", scheme: "http",
    addr: "ea6oxbbgcgd6uso4jkbxdzjokigi2uztfn7jy4yrm3tmlbvjcuewyuad.onion/", desc: "Tor service." },
  { page: 2, name: "nitega", cat: "EMAIL", scheme: "http",
    addr: "pwnxp3jvxapsaqry6pcomfkd4g3pth6nf5a6qlm5eyue4guocbsphrqd.onion/", desc: "Tor service." },
  { page: 2, name: "nonwo", cat: "EMAIL", scheme: "http",
    addr: "uohj2kmbnoto2nigtsnosfqgjeja5sprtnpb66bgeiotzujexzevouid.onion/", desc: "Tor service." },
  { page: 2, name: "orwell", cat: "EMAIL", scheme: "http",
    addr: "oo4a5fbitngtpxc6todrpwlnq7z4jau4x5hmfirotiuhadtdwoldy5qd.onion/", desc: "Tor service." },
  { page: 2, name: "qqbbs", cat: "EMAIL", scheme: "http",
    addr: "aq2f24ccixpfvq2nxw4gpozdcfb3bhrgnswf4oxx22jkw2hbqq3b4eqd.onion/", desc: "BBS / chat on Tor." },
  { page: 2, name: "ihp", cat: "EMAIL", scheme: "http",
    addr: "n22igu666q5itcsr4sznce7a6wyvqugiwwdvtunqb6imogqiqhkhplyd.onion/", desc: "Tor service." },
  { page: 2, name: "kozonygi", cat: "EMAIL", scheme: "http",
    addr: "ooh6e6c3jc4uxmq6ckywbqzscefvfbeuqbzabiiqbt54cv23cxvec2qd.onion/", desc: "Tor service." },
  { page: 2, name: "roberpolsen", cat: "EMAIL", scheme: "http",
    addr: "fs4lnzvstmzxgo2dne6jcj436agjvhpjerju2nqowu2kx66mn7asf6yd.onion/", desc: "Tor service." },
  { page: 2, name: "rocpiiz", cat: "EMAIL", scheme: "http",
    addr: "kmksg5s5mb64c3gxxw2ltrk2yeqphzgfbgy7xwrm335blpvdumgzbiyd.onion/", desc: "Tor service." },
  { page: 2, name: "syyqe", cat: "EMAIL", scheme: "http",
    addr: "fiy37zb6iqlh2imoe272qgt7tj3lm5fhersqo3ploago6ckcpbn6liid.onion/", desc: "Tor service." },
  { page: 2, name: "tymeioigi", cat: "EMAIL", scheme: "http",
    addr: "7kd5gvuzuu44obhhghomhr4sisjfbrpw5bkcofjqknmxx6sfcw3rerid.onion/", desc: "Tor service." },
  { page: 2, name: "PissMail", cat: "EMAIL", scheme: "http",
    addr: "pissmaiamldg5ciulncthgzudvh5d55dismyqf6qdkx372n2b5osefid.onion/", desc: "Email service on Tor." },
  { page: 2, name: "TorMatrix", cat: "EMAIL", scheme: "http",
    addr: "qghpxemxapancgn5vg6hwcmhssxmq2pbjd6jcsxj7bzuv5az544ybhqd.onion/", desc: "Matrix chat server on Tor." },
  { page: 2, name: "Mailum", cat: "EMAIL", scheme: "http",
    addr: "mailum3h3jwoeptq7p6wxoigqvc4m25kujxfybu7mud3uxkmebnphmad.onion/", desc: "Secure email service." },
  { page: 2, name: "Freemail", cat: "EMAIL", scheme: "http",
    addr: "freemaild77oyjrldgjyqrdyfhald5jshrfopfl54naflibq7yupalqd.onion/", desc: "Free Tor email service." },
  { page: 2, name: "danwin1210.de", cat: "EMAIL", scheme: "http",
    addr: "mail.danielas3rtn54uwmofdo3x2bsdifr47huasnmbgqzfrec5ubupvtpid.onion/", desc: "Daniel's Tor mail server." },
  { page: 2, name: "Kiwi IRC", cat: "EMAIL", scheme: "http",
    addr: "34vnln24rlakgbk6gpityvljieayyw7q4bhdbbgs6zp2v5nbh345zgad.onion/webchat/", desc: "IRC webchat over Tor." },
  { page: 2, name: "major", cat: "EMAIL", scheme: "http",
    addr: "majorbdz7hyq7rocc4sxrapgdx5wrlzrqkdkwepak4akg5rrzubtebyd.onion/", desc: "Tor chat / service." },
  { page: 2, name: "ZNC", cat: "EMAIL", scheme: "http",
    addr: "moz5kotsnjony4oxccxfo4lwk3pvoxmdoljibhgoonzgzjs5oemtjmqd.onion/", desc: "IRC bouncer on Tor." },
  { page: 2, name: "Private Note", cat: "TOOLS", scheme: "http",
    addr: "privatemijde3bjm5p6rmlraohv7742natbaqngyoqg3wobtpseos4qd.onion/", desc: "Self-destructing private notes." },
  { page: 2, name: "Sonar", cat: "EMAIL", scheme: "http",
    addr: "sonarmsng5vzwqezlvtu2iiwwdn3dxkhotftikhowpfjuzg7p3ca5eid.onion/", desc: "Tor messaging service." },
  { page: 2, name: "CryptoNeko", cat: "EMAIL", scheme: "http",
    addr: "gge37trm7ia25brj425ri7e2pmugincsm6c2aiaa5wv6tmlztdffd3ad.onion/", desc: "Tor chat / community." },
  { page: 2, name: "可愛い", cat: "EMAIL", scheme: "http",
    addr: "kawaiientmjfx4hjvwyjl2owa3pvrncsaotbws2ichnhh76uxd3yhbyd.onion/", desc: "Tor community service." },

  // Forums & Social
  { page: 2, name: "nitter (1)", cat: "FORUMS", scheme: "http",
    addr: "nitter7bryz3jv7e3uekphigvmoyoem4al3fynerxkj22dmoxoq553qd.onion/", desc: "Alternative X/Twitter frontend." },
  { page: 2, name: "nitter (2)", cat: "FORUMS", scheme: "http",
    addr: "4g47cxugkohbweao2x66nnxxfoe3k7gdfzxej537nhdbwr522sbjxeqd.onion/", desc: "Alternative X/Twitter frontend." },
  { page: 2, name: "nitter (3)", cat: "FORUMS", scheme: "http",
    addr: "aaaaaxx74hbzeibageieowryhsqvimbdiitfkfe47tvgawkwkjh3coqd.onion/", desc: "Alternative X/Twitter frontend." },
  { page: 2, name: "fuwafuwa.moe", cat: "FORUMS", scheme: "http",
    addr: "fwfwqtpi2ofmehzdxe3e2htqfmhwfciwivpnsztv7dvpuamhr72ktlqd.onion/", desc: "Community site on Tor." },
  { page: 2, name: "Galaxy3", cat: "FORUMS", scheme: "http",
    addr: "galaxy3bhpzxecbywoa2j4tg43muepnhfalars4cce3fcx46qlc6t3id.onion/", desc: "Darknet social network." },
  { page: 2, name: "Mastodon link", cat: "FORUMS", scheme: "http",
    addr: "66fweqwmqobgkzshkibab53qk3kmqy62mo5jkiohrth2nzied43cu4qd.onion/", desc: "Mastodon instance on Tor." },
  { page: 2, name: "TorBook", cat: "FORUMS", scheme: "http",
    addr: "torbookunuvxmwk57tfsqoljttg4lus3lkj6xcdf7uyyhdp5rjf7xcqd.onion/", desc: "Social network on Tor." },
  { page: 2, name: "Raddle", cat: "FORUMS", scheme: "http",
    addr: "c32zjeghcp5tj3kb72pltz56piei66drc63vkhn5yixiyk4cmerrjtid.onion/", desc: "Link aggregator & forum." },
  { page: 2, name: "The Stock Insiders", cat: "FORUMS", scheme: "http",
    addr: "thestock6nonb74owd6utzh4vld3xsf2n2fwxpwywjgq7maj47mvwmid.onion/", desc: "Stock discussion forum." },
  { page: 2, name: "The Underground Railroad Chat", cat: "FORUMS", scheme: "http",
    addr: "cboxkuuxrtulkkxhod2pxo3la25tztcp4cdjmc75wc5airqqliq2srad.onion/", desc: "Community chat." },
  { page: 2, name: "Recon", cat: "FORUMS", scheme: "http",
    addr: "recon222tttn4ob7ujdhbn3s4gjre7netvzybuvbq2bcqwltkiqinhad.onion/", desc: "Darknet search/forum." },
  { page: 2, name: "AnonGTS", cat: "FORUMS", scheme: "http",
    addr: "eux4gt4qcaiesps5w5rppxcenoe5shapwycums5yuiikmc4mpc74gpyd.onion/", desc: "Community forum." },
  { page: 2, name: "8chan.moe", cat: "FORUMS", scheme: "http",
    addr: "4usoivrpy52lmc4mgn2h34cmfiltslesthr56yttv2pxudd3dapqciyd.onion/", desc: "Imageboard on Tor." },
  { page: 2, name: "Endchan", cat: "FORUMS", scheme: "http",
    addr: "enxx3byspwsdo446jujc52ucy2pf5urdbhqw3kbsfhlfjwmbpj5smdad.onion/", desc: "Imageboard on Tor." },
  { page: 2, name: "Paradise", cat: "FORUMS", scheme: "http",
    addr: "4drjmo7z2dld4mci2limogypdibxxpg7dad6g2snnrdufw6lcradc2qd.onion/", desc: "Forum / community." },
  { page: 2, name: "Permed Pubes", cat: "FORUMS", scheme: "http",
    addr: "ylwbs62zfllr4hhailwwysq2erzoxqcwqhfokkzimi73c2n4fp3mspad.onion/", desc: "Community site." },
  { page: 2, name: "GuanXi", cat: "FORUMS", scheme: "http",
    addr: "lhyytrv3v7m3upeevqtgvan7hlcfklc5qxumsamopyut723uz6cpwqid.onion/", desc: "Community forum." },
  { page: 2, name: "MEGA Chat", cat: "FORUMS", scheme: "http",
    addr: "ylmjp76zk4ndvgpncbtgzrfsrzpblvlzgtuoduqgygwdlexou64iwfqd.onion/", desc: "Chat community." },
  { page: 2, name: "SHTF - SHTF Preparedness Forum", cat: "FORUMS", scheme: "http",
    addr: "pv6vfjj67wb4kooyq265z7fi4qi2lsa7m6e5wzzh7ahd42c7vpywn4id.onion/", desc: "Preparedness forum." },
  { page: 2, name: "Dark Secrets - Confess Your Secrets", cat: "FORUMS", scheme: "http",
    addr: "cxaizvfj7atrpsuu57pqv3i4zjchntglma2x7ppqle5vf3nwaqmxyyid.onion/", desc: "Anonymous confessions board." },
  { page: 2, name: "Dankrabb1t Chat", cat: "FORUMS", scheme: "http",
    addr: "drc5nsfrndvr4zro5tpz3iwk5omrwpszq75upbxrmkfkpny5yrt4gfyd.onion/", desc: "Community chat." },
  { page: 2, name: "Pitch", cat: "FORUMS", scheme: "http",
    addr: "pitchprash4aqilfr7sbmuwve3pnkpylqwxjbj2q5o4szcfeea6d27yd.onion/", desc: "Microblogging on Tor." },
  { page: 2, name: "Leftypol", cat: "FORUMS", scheme: "http",
    addr: "76i2c3hn55fcj5nut3tqlboqqbbh23zvphv7lefk3vftpx6wketlanyd.onion/", desc: "Imageboard on Tor." },
  { page: 2, name: "Leftychan", cat: "FORUMS", scheme: "http",
    addr: "leftychans5gstl4zee2ecopkv6qvzsrbikwxnejpylwcho2yvh4owad.onion/", desc: "Imageboard on Tor." },
  { page: 2, name: "WSS.chat", cat: "FORUMS", scheme: "http",
    addr: "wsssspmmqsmqarsjxe643rkfafirnxxx3gffcygyxz3k57h6beudstad.onion/", desc: "Chat platform." },
  { page: 2, name: "Bizzle forum", cat: "FORUMS", scheme: "http",
    addr: "bizzle7qdloigdiiqionusf7dfw6tmrqhtjwkjviwtjmwovphqftvaid.onion/", desc: "Discussion forum." },
  { page: 2, name: "Lamdaplusjs", cat: "FORUMS", scheme: "http",
    addr: "lambdaplusjs35padjaiz4jw2fugdoeutse262phqr72uf634s2wdbqd.onion/All/", desc: "Forum / board." },
  { page: 2, name: "One Piece Chat", cat: "FORUMS", scheme: "http",
    addr: "66x7svnoqejhh5dftqkppytakb7o7xhtm3drqbfr7pbihbgcn3mm4ayd.onion/", desc: "Fan chat on Tor." },
  { page: 2, name: "dread", cat: "FORUMS", scheme: "http",
    addr: "dreadytofatroptsdj6io7l3xptbet6onoyno2yv7jicoxknyazubrad.onion/", desc: "Darknet Reddit-like forum." },
  { page: 2, name: "HeLL Forum", cat: "FORUMS", scheme: "http",
    addr: "hell2ker5i3xsy6szrl2pulaqo3jhcz6pt7ffdxtuqjqiycvmlkcddqd.onion/", desc: "Discussion forum." },

  // Leaks & Rights
  { page: 2, name: "SecureDrop", cat: "LEAKS", scheme: "http",
    addr: "sdolvtfhatvsysc6l34d65ymdwxcujausv7k5jk4cy5ttzhjoi6fzvyd.onion/", desc: "Open-source whistleblower submission system." },
  { page: 2, name: "AfriLeaks", cat: "LEAKS", scheme: "http",
    addr: "f3mryj3e2uw2zrv3zv6up6maqosgzn27frz7xodvpl7pkestoyigtkad.onion/", desc: "Whistleblowing platform." },
  { page: 2, name: "The Guardian", cat: "LEAKS", scheme: "http",
    addr: "xp44cagis447k3lpb4wwhcqukix6cgqokbuys24vmxmbzmaq2gjvc2yd.onion/", desc: "The Guardian SecureDrop." },
  { page: 2, name: "ProPublica", cat: "LEAKS", scheme: "https",
    addr: "p53lf57qovyuvwsc6xnrppyply3vtqm7l6pcobkmyqsiofyeznfu5uqd.onion/", desc: "ProPublica onion mirror." },
  { page: 2, name: "Judicial review", cat: "LEAKS", scheme: "http",
    addr: "caseslrwwcr744frvczmogqpa5jxfl6qhx3fxi2ne5pnro4yvsevhzid.onion/", desc: "Legal & case archive." },
  { page: 2, name: "Judicial review / DDoSecrets", cat: "LEAKS", scheme: "http",
    addr: "ddosxlvzzow7scc7egy75gpke54hgbg2frahxzaw6qq5osnzm7wistid.onion/wiki/Distributed_Denial_of_Secrets", desc: "Distributed Denial of Secrets wiki." },
  { page: 2, name: "Hush Line", cat: "LEAKS", scheme: "http",
    addr: "j5kv55yiu3rneydqn4f35kyhejbq3fhkkm7glg5nbtvxgaxthou7g2ad.onion/", desc: "Anonymous tip line." },
  { page: 2, name: "CNN", cat: "LEAKS", scheme: "http",
    addr: "qmifwf762qftydprw2adbg7hs2mkunac5xrz3cb5busaflji3rja5lid.onion/", desc: "News tip line / mirror." },
  { page: 2, name: "ParkTrack", cat: "LEAKS", scheme: "http",
    addr: "y2u2kktykfwba7offqeynxsthsbaiznnmysew2so34fxgh6moss5taqd.onion/", desc: "Tracking & resources." },
  { page: 2, name: "BureBureBure", cat: "LEAKS", scheme: "http",
    addr: "bure3iqeqde7ynpluyuubochndt33wwsbkmo7kgf32bmli4zigjwvzid.onion/", desc: "Tor hidden service." },
  { page: 2, name: "YBTI", cat: "LEAKS", scheme: "http",
    addr: "ybti.psyciumunsqarzsehz5xlgsi2mg4dkvntwf5bwj5kwbcbazwiuhna2ad.onion/", desc: "Tor hidden service." },
  { page: 2, name: "Four Thieves Vinegar Collection", cat: "LEAKS", scheme: "http",
    addr: "ga5wrpojaen4lhedpp2ccbps2gzdt5kxtyvqwr364jji53oqjbsbdvyd.onion/", desc: "Open-source harm reduction & science." },
  { page: 2, name: "Eupra", cat: "LEAKS", scheme: "http",
    addr: "eupra3pj6ykvqvtr74aalae7msnq6mewfwaohkqq3qdbnxsevnmhjlid.onion/", desc: "Tor hidden service." },
  { page: 2, name: "Front Line Defenders", cat: "LEAKS", scheme: "http",
    addr: "3g2wfrenve2xcxiotthk4fcsnymzwfbttqbiwveoaox7wxkdh7voouqd.onion/", desc: "Human rights defenders support." },
  { page: 2, name: "FsFe", cat: "LEAKS", scheme: "http",
    addr: "fsfeorg3hsfyuhmdylxrqdvgsmjeoxuuug5a4dv3c3grkxzsl33d3xyd.onion/", desc: "Free Software Foundation Europe." },
  { page: 2, name: "radar.squat.net", cat: "LEAKS", scheme: "http",
    addr: "3m2pgmhdsgrneurfbi5oxelzbytcgxaeajsmtxuijhen3l3asu3c5yad.onion/", desc: "Events & community calendar." },
  { page: 2, name: "MIN", cat: "LEAKS", scheme: "http",
    addr: "almhvxlkr4wwj7ah564vd4rwqk7bfcjiupyf7rs6ppcg5d7bgavbscad.onion/", desc: "Tor service." },
  { page: 2, name: "SVR", cat: "LEAKS", scheme: "http",
    addr: "svrgovru24yd42e6mmrnohzs37hb35yqeulvmvkc76e3drb75gs4qrid.onion/", desc: "Official onion site." },
  { page: 2, name: "PubLeaks", cat: "LEAKS", scheme: "http",
    addr: "eozjdgpnnmvcfn3drxtirjcn5c27ydkzqlzn4iptam54eewhji6qlqqd.onion/", desc: "Investigative journalism leak portal." },
  { page: 2, name: "Cryptonix Project", cat: "LEAKS", scheme: "http",
    addr: "eus53s7cg5h6ifwyz5re7bb2xi67xnbuer4srzticakr2uoyu7oeahqd.onion/", desc: "Privacy & tech project." },
  { page: 2, name: "North Korea", cat: "LEAKS", scheme: "http",
    addr: "xkc4r7ta52yl77n22s7u3352j2pkpr24jmyf4w2nnsgukg3lrlvfjsqd.onion/", desc: "Information resource." },
  { page: 2, name: "Anonymous Gratis", cat: "LEAKS", scheme: "http",
    addr: "anonymous3yfsvwiroavlno5xzpyvqndqfnltj4wxonyfaset4ay6fyd.onion/", desc: "Tor service." },
  { page: 2, name: "Covid is a Scam", cat: "LEAKS", scheme: "http",
    addr: "cve7bmoj64qci75lh7lfruwhyork5kyymaiibytsifxjfz7lya7p7yad.onion/", desc: "Tor site." },
  { page: 2, name: "Victor - Hostile Communication", cat: "LEAKS", scheme: "http",
    addr: "rq2i5iwfiifyzclzqr6jlc67mafchk4javsn7fuzwtfkpismp44nphqd.onion/", desc: "Security & comms guide." },
  { page: 2, name: "The Opsec Bible", cat: "SECURITY", scheme: "http",
    addr: "opbible7nans45sg33cbyeiwqmlp5fu7lklu6jd6f3mivrjeqadco5yd.onion/", desc: "Operational security guide." },
  { page: 2, name: "Nowhere", cat: "LEAKS", scheme: "http",
    addr: "nowherejezfoltodf4jiyl6r56jnzintap5vyjlia7fkirfsnfizflqd.onion/", desc: "Tor service." },
  { page: 2, name: "obsidian.st onion service", cat: "LEAKS", scheme: "http",
    addr: "obsidiand244wsh2jnmqvnim2becs73dims5wc5hzse3o5ywvw6ryoyd.onion/", desc: "Tor service." },
  { page: 2, name: "RiseUp", cat: "PRIVACY", scheme: "http",
    addr: "vww6ybal4bd7szmgncyruucpgfkqahzddi37ktceo3ah7ngmcopnpyyd.onion/", desc: "Activist email & VPN collective." },
  { page: 2, name: "DefCon", cat: "SECURITY", scheme: "http",
    addr: "g7ejphhubv5idbbu3hb3wawrs5adw7tkx7yjabnf65xtzztgg4hcsqqd.onion/", desc: "DEF CON security conference mirror." },
  { page: 2, name: "BlackHost", cat: "HOSTING", scheme: "http",
    addr: "blackhost7pws76u6vohksdahnm6adf7riukgcmahrwt43wv2drvyxid.onion/", desc: "Tor hosting service." },
  { page: 2, name: "Tech Learning Collective", cat: "SECURITY", scheme: "http",
    addr: "lpiyu33yusoalp5kh3f4hak2so2sjjvjw5ykyvu2dulzosgvuffq6sad.onion/", desc: "Tech & security education." },
  { page: 2, name: "RelateList", cat: "SEARCH", scheme: "http",
    addr: "relateoak2hkvdty6ldp7x67hys7pzaeax3hwhidbqkjzva3223jpxqd.onion/", desc: "Tor link directory." },
  { page: 2, name: "Ransomware Group Sites", cat: "LEAKS", scheme: "http",
    addr: "ransomwr3tsydeii4q43vazm7wofla5ujdajquitomtd47cxjtfgwyyd.onion/", desc: "Threat intel tracker." },
  { page: 2, name: "Wizardry and Steamworks", cat: "DEV", scheme: "http",
    addr: "3wymlmcsvxiaqzmbepsdawqpk6o2qsk65jhms72qqjulk5u4bgmvs3qd.onion/", desc: "Tech & sysadmin wiki." },
  { page: 2, name: "The firmware backups", cat: "DEV", scheme: "http",
    addr: "offpnnfq5oeksci5zbapal7aw5bugel2jbxlnrm33fjscks2wfzgjbid.onion/", desc: "Firmware backup archive." },
  { page: 2, name: "OpenBSD Repositories", cat: "LINUX", scheme: "http",
    addr: "oqptm57xf2g6mziwphlf7eqmkdg3ni6qneuuf3wbqzhdfcjufhumaxyd.onion/", desc: "OpenBSD mirrors on Tor." },
  { page: 2, name: "DB dump", cat: "LEAKS", scheme: "http",
    addr: "trashbakket2sfmaqwmvv57dfnmacugvuhwxtxaehcma6ladugfe2cyd.onion/", desc: "Data archive." },
  { page: 2, name: "Archaic Binary", cat: "DEV", scheme: "http",
    addr: "2rwwci63bq33gupmks3x2lboqld3x2ody3sowksxhl4ymrey7wlddoyd.onion/", desc: "Software archive." },
  { page: 2, name: "Kernal", cat: "DEV", scheme: "http",
    addr: "cumshitudpemjs4exlopowrjlxj4gw7z3tvelx3wxkbqyihxkulyvpid.onion/", desc: "Tor service." },
  { page: 2, name: "InfoCon", cat: "SECURITY", scheme: "https",
    addr: "ezdhgsy2aw7zg54z6dqsutrduhl22moami5zv2zt6urr6vub7gs6wfad.onion/", desc: "Security conference archive." },
  { page: 2, name: "AnarSec", cat: "SECURITY", scheme: "http",
    addr: "uwb25d43nnzerbozmtviwn7unn7ku226tpsjyhy5n4st5cf3d4mtflqd.onion/", desc: "Security resources." },
  { page: 2, name: "Digidow", cat: "PRIVACY", scheme: "http",
    addr: "digidowhttlezhil6i7dpajfzku2duuzkyu4aork3wcqvrdyglcsrxyd.onion/", desc: "Digital identity privacy research." },
  { page: 2, name: "Email Self-Defence", cat: "PRIVACY", scheme: "http",
    addr: "hhldo3tnt5solzj2bwfvh7xm4slk2forpjwjyemhcfrlob5gq75gioid.onion/", desc: "FSF GPG encryption guide." },
  { page: 2, name: "Free Competitors", cat: "PRIVACY", scheme: "http",
    addr: "xhxcyntzwnbkdkpqqjmlsy7kmjgqubgtyghuh5yyd5j4ne54dbgdgkyd.onion/", desc: "Free/open-source alternatives." },
  { page: 2, name: "Icarus Project", cat: "PRIVACY", scheme: "http",
    addr: "icarus2yms7lbd33rlmfois75eeicqbn5nh7dnzvnf23bg2jwv4eilad.onion/", desc: "Privacy & tech resources." },
  { page: 2, name: "Kicksecure", cat: "LINUX", scheme: "http",
    addr: "www.w5j6stm77zs6652pgsij4awcjeel3eco7kvipheu6mtr623eyyehj4yd.onion/", desc: "Security-hardened Linux distro." },
  { page: 2, name: "LandChad.net", cat: "LINUX", scheme: "http",
    addr: "hp3fgghdt2qwnltz5iotm35gsgtcdc5ytaegmqg72aedqultms6bzlad.onion/", desc: "Self-hosting tutorial site." },
  { page: 2, name: "Libre Solutions Network", cat: "PRIVACY", scheme: "http",
    addr: "3vmmhpy7723gkeohqalch5ycesyjl7atnol5jdiqbb55a5be7bcmtrid.onion/", desc: "Free software solutions." },
  { page: 2, name: "No Trace Project", cat: "PRIVACY", scheme: "http",
    addr: "i4pd4zpyhrojnyx5l3d2siauy4almteocqow4bp2lqxyocrfy6prycad.onion/", desc: "Counter-surveillance resources." },
  { page: 2, name: "Naturella", cat: "BLOGS", scheme: "http",
    addr: "naturelwg7o3bhnhwcmn6svzoekxkl3pv365krgmdpckonf5xvarlkid.onion/", desc: "Tor hidden service." },
  { page: 2, name: "0ut3r Space", cat: "BLOGS", scheme: "https",
    addr: "reycdxyc24gf7jrnwutzdn3smmweizedy7uojsa7ols6sflwu25ijoyd.onion/", desc: "Tech & privacy blog." },
  { page: 2, name: "knowledge", cat: "SEARCH", scheme: "http",
    addr: "owlzyj4to3l5daq6edgsgp5z4lh4tzlnms4z6jv6xdtkily77j4b3byd.onion/", desc: "Knowledge repository." },
  { page: 2, name: "Security-in-a-box", cat: "SECURITY", scheme: "http",
    addr: "lxjacvxrozjlxd7pqced7dyefnbityrwqjosuuaqponlg3v7esifrzad.onion/", desc: "Digital security toolkit & guides." },
  { page: 2, name: "Daixin Team", cat: "LEAKS", scheme: "http",
    addr: "7ukmkdtyxdkdivtjad57klqnd3kdsmq6tp45rrsxqnu76zzv3jvitlqd.onion/", desc: "Threat intel reference." },
  { page: 2, name: "Fuck Facebook", cat: "PRIVACY", scheme: "http",
    addr: "4wbwa6vcpvcr3vvf4qkhppgy56urmjcj2vagu2iqgp3z656xcmfdbiqd.onion/", desc: "Anti-surveillance privacy site." },
  { page: 2, name: "OnionIndex", cat: "SEARCH", scheme: "http",
    addr: "jptvwdeyknkv6oiwjtr2kxzehfnmcujl7rf7vytaikmwlvze773uiyyd.onion/", desc: "Onion directory & search." },
  { page: 2, name: "Insta database", cat: "LEAKS", scheme: "http",
    addr: "leaklook7mhf6yfp6oyoyoe6rk7gmpuv2wdk5hgwhtu2ym5f4zvit7yd.onion/", desc: "Data lookup reference." },
  { page: 2, name: "4get", cat: "SEARCH", scheme: "http",
    addr: "4getwebfrq5zr4sxugk6htxvawqehxtdgjrbcn2oslllcol2vepa23yd.onion/", desc: "Privacy-respecting metasearch engine." },
  { page: 2, name: "Bashe", cat: "LEAKS", scheme: "http",
    addr: "basheqtvzqwz4vp6ks5lm2ocq7i6tozqgf6vjcasj4ezmsy4bkpshhyd.onion/", desc: "Tor hidden service." },
  { page: 2, name: "Kaizushi's Little Onion Server", cat: "HOSTING", scheme: "http",
    addr: "kaizushih5iec2mxohpvbt5uaapqdnbluaasa2cmsrrjtwrbx46cnaid.onion/", desc: "Personal onion server." },
  { page: 2, name: "SporeStack", cat: "HOSTING", scheme: "http",
    addr: "spore64i5sofqlfz5gq2ju4msgzojjwifls7rok2cti624zyq3fcelad.onion/", desc: "Privacy-focused VPS hosting." },
  { page: 2, name: "Daniel's Hosting", cat: "HOSTING", scheme: "http",
    addr: "dhosting4xxoydyaivckq7tsmtgi4wfs3flpeyitekkmqwu4v4r46syd.onion/", desc: "Free Tor web hosting." },
  { page: 2, name: "Cake Hosting Service", cat: "HOSTING", scheme: "http",
    addr: "3u43xzqqujuj5auwgvtvmirt23itxrlcqb3y6ednfdda5byvz7pbjzid.onion/", desc: "Onion web hosting." },
  { page: 2, name: "Freedom Hosting Reloaded", cat: "HOSTING", scheme: "http",
    addr: "fhostingineiwjg6cppciac2bemu42nwsupvvisihnczinok362qfrqd.onion/", desc: "Anonymous Tor hosting." },
  { page: 2, name: "PrivateAlps", cat: "HOSTING", scheme: "http",
    addr: "4wfsdhkbrdt6jwlozcmw2lzthoghgdrt3pty2vfre2ysdguvpazwfjad.onion/", desc: "Offshore privacy hosting." },
  { page: 2, name: "IncogNet", cat: "HOSTING", scheme: "http",
    addr: "incoghostm2dytlqdiaj3lmtn7x2l5gb76jhabb6ywbqhjfzcoqq6aad.onion/", desc: "Privacy-focused hosting provider." },
  { page: 2, name: "UDN", cat: "HOSTING", scheme: "http",
    addr: "ax3zoslh2ujdq3joyibdn657mhjfxjm637vxiix7iilxnfbsabces4qd.onion/", desc: "Tor hosting/network." },
  { page: 2, name: "Privex", cat: "HOSTING", scheme: "http",
    addr: "privex3guvvasyer6pxz2fqcgy56auvw5egkir6ykwpptferdcb5toad.onion/", desc: "Privacy-focused VPS hosting." },
  { page: 2, name: "FlokiNET", cat: "HOSTING", scheme: "http",
    addr: "vf7vsrexwb7e4j65idp4hq4eqlvjiwrnvi3jnb4st7oteer5tzgvhaqd.onion/", desc: "Secure & resilient hosting." }
];

let activeCategory = "ALL";
let currentPage = 1;
const TOTAL_PAGES = 2;

document.addEventListener('DOMContentLoaded', () => {
  renderFilters();
  renderLinks();
  setupEvents();
  updateStats();
  setupScrollTop();
  spawnComets();
});

// ----- RENDER -----
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function renderFilters() {
  const box = document.getElementById('filter-chips');
  if (!box) return;
  box.textContent = '';

  const make = (key, label) => {
    const b = el('button', 'chip' + (key === activeCategory ? ' active' : ''), label);
    b.type = 'button';
    b.dataset.cat = key;
    b.addEventListener('click', () => {
      activeCategory = key;
      currentPage = 1;
      renderFilters();
      renderLinks();
    });
    return b;
  };

  box.appendChild(make('ALL', 'ALL'));
  Object.keys(CATEGORIES).forEach(k => box.appendChild(make(k, CATEGORIES[k].label.toUpperCase())));
}

function renderLinks() {
  const container = document.getElementById('links-container');
  if (!container) return;
  const q = (document.getElementById('search-links')?.value || '').trim().toLowerCase();
  const isFiltering = activeCategory !== 'ALL' || q.length > 0;

  const items = onionData.filter(i => {
    const inPage = isFiltering ? true : i.page === currentPage;
    const inCat = activeCategory === 'ALL' || i.cat === activeCategory;
    const hay = `${i.name} ${i.desc} ${i.addr} ${CATEGORIES[i.cat].label}`.toLowerCase();
    return inPage && inCat && (!q || hay.includes(q));
  });

  container.textContent = '';

  if (!items.length) {
    container.appendChild(el('div', 'empty-state', 'No services match your filter.'));
    renderPagination(false);
    return;
  }

  items.forEach(i => {
    const card = el('div', 'card');
    card.setAttribute('role', 'region');
    card.setAttribute('aria-label', i.name);

    const top = el('div', 'card-top');
    top.appendChild(el('h3', '', i.name));
    top.appendChild(el('span', 'card-cat', CATEGORIES[i.cat].label.toUpperCase()));
    card.appendChild(top);

    card.appendChild(el('p', '', i.desc));
    card.appendChild(el('code', 'onion-addr', i.addr));

    const actions = el('div', 'card-actions');
    const fullUrl = `${i.scheme}://${i.addr}`;

    const copy = el('button', 'card-btn primary');
    copy.type = 'button';
    copy.innerHTML = '<i class="fas fa-copy"></i> COPY';
    copy.addEventListener('click', () => copyText(fullUrl));
    actions.appendChild(copy);

    const open = el('a', 'card-btn secondary');
    open.href = fullUrl;
    open.target = '_blank';
    open.rel = 'noopener noreferrer';
    open.title = 'Opens only inside Tor Browser';
    open.innerHTML = '<i class="fas fa-external-link-alt"></i> TOR';
    actions.appendChild(open);

    if (i.official) {
      const verify = el('a', 'card-btn secondary');
      verify.href = i.official;
      verify.target = '_blank';
      verify.rel = 'noopener noreferrer';
      verify.title = 'Official clearnet page to cross-check the address';
      verify.innerHTML = '<i class="fas fa-check-double"></i> VERIFY';
      actions.appendChild(verify);
    }

    card.appendChild(actions);
    container.appendChild(card);
  });

  renderPagination(!isFiltering);
}

function renderPagination(show) {
  let nav = document.getElementById('pagination-controls');
  const container = document.getElementById('links-container');
  if (!container) return;

  if (!nav) {
    nav = el('div', 'pagination-controls');
    nav.id = 'pagination-controls';
    nav.style.display = 'flex';
    nav.style.justifyContent = 'center';
    nav.style.alignItems = 'center';
    nav.style.gap = '12px';
    nav.style.margin = '28px 0';
    container.insertAdjacentElement('afterend', nav);
  }

  if (!show) {
    nav.style.display = 'none';
    return;
  }

  nav.style.display = 'flex';
  nav.textContent = '';

  const prevBtn = el('button', 'card-btn secondary', 'PREV');
  prevBtn.type = 'button';
  prevBtn.disabled = currentPage <= 1;
  prevBtn.addEventListener('click', () => {
    if (currentPage > 1) {
      currentPage--;
      renderLinks();
      scrollToTop();
    }
  });

  const indicator = el('span', 'page-indicator', `PAGE ${currentPage} / ${TOTAL_PAGES}`);

  const nextBtn = el('button', 'card-btn primary', 'NEXT');
  nextBtn.type = 'button';
  nextBtn.disabled = currentPage >= TOTAL_PAGES;
  nextBtn.addEventListener('click', () => {
    if (currentPage < TOTAL_PAGES) {
      currentPage++;
      renderLinks();
      scrollToTop();
    }
  });

  nav.appendChild(prevBtn);
  nav.appendChild(indicator);
  nav.appendChild(nextBtn);
}

function updateStats() {
  const set = (id, v) => { const n = document.getElementById(id); if (n) n.textContent = v; };
  set('total-links', onionData.length);
  set('total-cats', Object.keys(CATEGORIES).length);
  set('listing-counter', `LISTED: ${onionData.length}`);
}

// ----- EVENTS -----
function setupEvents() {
  const input = document.getElementById('search-links');
  if (input) input.addEventListener('input', () => {
    currentPage = 1;
    renderLinks();
  });
}

function clearSearch() {
  const input = document.getElementById('search-links');
  if (input) input.value = '';
  activeCategory = 'ALL';
  currentPage = 1;
  renderFilters();
  renderLinks();
}

function copyText(text) {
  navigator.clipboard.writeText(text)
    .then(() => showNotification('Address copied. Paste it into Tor Browser.', 'success'))
    .catch(() => showNotification('Failed to copy to clipboard', 'error'));
}

// ----- TOASTS -----
function showNotification(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const toast = el('div', `toast toast-${type}`);
  const icon = type === 'success' ? 'fa-check' : (type === 'error' || type === 'warning') ? 'fa-exclamation-triangle' : 'fa-info-circle';
  const i = el('i', `fas ${icon}`);
  toast.appendChild(i);
  toast.appendChild(el('span', '', message));
  container.appendChild(toast);
  setTimeout(() => toast.classList.add('show'), 10);
  setTimeout(() => { toast.classList.remove('show'); setTimeout(() => toast.remove(), 300); }, 3000);
}

// ----- SCROLL TOP -----
function scrollToTop() { window.scrollTo({ top: 0, behavior: 'smooth' }); }
function setupScrollTop() {
  const btn = document.getElementById('scroll-top');
  if (!btn) return;
  window.addEventListener('scroll', () => btn.classList.toggle('visible', window.scrollY > 400));
}

// ----- COMETS -----
function createComet() {
  const comet = document.createElement('div');
  comet.className = 'comet';
  const duration = 4 + Math.random() * 6;
  comet.style.left = Math.random() * 100 + '%';
  comet.style.setProperty('--comet-duration', duration + 's');
  comet.style.setProperty('--comet-size', (2 + Math.random() * 3) + 'px');
  comet.style.setProperty('--tail-length', (80 + Math.random() * 150) + 'px');
  document.body.appendChild(comet);
  setTimeout(() => comet.remove(), duration * 1000);
}
function spawnComets() {
  createComet();
  setTimeout(spawnComets, 1500 + Math.random() * 3000);
}

window.clearSearch = clearSearch;
window.scrollToTop = scrollToTop;
