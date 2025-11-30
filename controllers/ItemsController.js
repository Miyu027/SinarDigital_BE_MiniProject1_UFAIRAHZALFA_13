import fs from "fs";


let items = JSON.parse(fs.readFileSync("./items.json", "utf-8"));

function generateStory(item) {
    const randomList = [
    "Suatu hari, {item} tiba-tiba bangun dan menyadari dirinya bukan benda mati, tapi karyawan part-time di alam semesta yang tugasnya ngecek apakah bintang-bintang sudah absen atau belum. Dia stress karena Jupiter minta izin sakit padahal ketahuan main Mobile Legends sampai subuh.",

    "Menurut pengakuan seorang petani, {item} pernah lari dari rumah karena tidak tahan dijadikan alas gelas teh manis. Benda itu kabur ke hutan, bertemu kelinci, lalu ikut seminar motivasi yang diisi ayam berkacamata.",

    "Para ilmuwan bingung ketika {item} tiba-tiba memutar lagu dangdut dari dalam dirinya. Lebih aneh lagi, lagu itu baru rilis 5 tahun ke depan dan penyanyinya belum lahir.",

    "Dalam sebuah mimpi kolektif warga desa, {item} muncul sebagai raja kerajaan emosi, memerintahkan rakyatnya untuk sedih setiap Selasa dan tertawa setiap hari ganjil sebelum subuh.",

    "Seorang kakek melihat {item} naik angkot sendirian sambil membawa koper. Ketika ditanya mau ke mana, benda itu hanya menjawab, “Saya ingin menemukan jati diri saya, Pak.” Lalu turun di lampu merah.",

    "Di perayaan hari raya entah apa, {item} muncul di tengah panggung, mengumumkan bahwa dirinya hamil tiga ekor cicak dan satu ide startup yang tidak realistis.",

    "Menurut tetangga, {item} sering keluar rumah tengah malam buat lari maraton dengan sapu ijuk, dan sapu ijuk selalu menang.",

    "Dalam dokumen rahasia pemerintah, {item} ditemukan duduk di ruang rapat, memberi pendapat tentang cuaca global padahal dia cuma menjawab pertanyaan dengan suara “eeeaaaa”.",

    "Seorang ilmuwan menemukan bahwa {item} bisa berubah bentuk menjadi WiFi yang hanya bekerja saat tidak dibutuhkan.",

    "Pada suatu malam, {item} berdebat dengan jam weker mengenai arti kehidupan. Jam weker menang karena lebih tua 12 jam.",

    "Seekor burung melaporkan bahwa {item} membully angin dan membuatnya berhenti bertiup selama 3 menit.",

    "Ketika bulan purnama, {item} berubah menjadi penyanyi opera yang hanya bisa menyanyikan lirik “iyaa gitu deh”.",

    "Dalam kastil antah berantah, {item} menjadi pemimpin pasukan sendok yang memulai perang melawan garpu karena merasa giginya terlalu tajam.",

    "Pagi itu, {item} memutuskan untuk belajar yoga, tapi berakhir menjadi helikopter yang berputar terlalu cepat sampai mengubah arah angin.",

    "Warga kota panik karena {item} tiba-tiba mendeklarasikan dirinya sebagai ibu kota baru negara.",

    "Seorang bocah mengaku melihat {item} mengajar kelas matematika untuk kecoa-kecoa genius di dapurnya.",

    "Menurut legenda, {item} pernah mencuri awan dan membuat hujan marah besar hingga turun batu es berbentuk jempol kaki.",

    "Dalam museum rahasia, {item} dipasang sebagai karya seni abstrak yang hanya bisa dipahami oleh orang yang pernah tidak sengaja makan sabun.",

    "Pada suatu sore, {item} duduk di halte bus sambil membacakan puisi kepada batu kerikil tentang cinta tak berbalas.",

    "Seekor kucing mengatakan bahwa {item} kadang suka meminjam kumisnya buat selfie.",

    "Menurut rumor, {item} pernah melakukan stand-up comedy tapi penonton hanya tertawa karena kursi mereka goyang, bukan karena lucu.",

    "Dalam rapat kosmik, {item} menentukan jadwal kerusakan printer di seluruh dunia.",

    "Di hari Kamis kelabu, {item} terjebak di lift bersama tiga bayangan dirinya sendiri dan mereka berempat bertengkar siapa yang paling nyata.",

    "Saksi mata melihat {item} membuat pesugihan dengan celengan ayam untuk menambah followers Instagram.",

    "Ketika hujan badai, {item} terbang ke angkasa dan kembali membawa oleh-oleh: satu bintang kecil dan sebuah hutang cicilan.",

    "Dalam mimpi seseorang, {item} menjalankan restoran yang hanya menyajikan es batu dengan topping filosofi hidup.",

    "{item} pernah diculik alien tapi dikembalikan karena dianggap terlalu ribut berdebat dengan AC pesawat luar angkasa.",

    "Di sebuah kelas, {item} ketahuan mencontek jawaban dari kalender dinding yang sebenarnya tidak ikut ujian.",

    "{item} pernah menggantikan posisi Matahari selama dua menit, tapi tidak ada yang sadar karena langit lagi mendung.",

    "Menurut dokumen rahasia antariksa, {item} diminta kecilkan volume karena terlalu berisik saat mengorbit ego seseorang.",

    "Seorang nelayan menemukan {item} terapung di laut sambil mengkritik rasa asin air laut.",

    "Seekor anjing melihat {item} kabur dari rumah karena lelah disalahkan setiap ada bau aneh.",

    "Saksi menyebut {item} menjadi penyebab mimpi buruk kolektif tentang mie instan rasa kekecewaan.",

    "Ketika ditanya cita-cita, {item} menjawab ingin menjadi kipas angin profesional yang bekerja di konser.",

    "{item} pernah naik gunung sendirian hanya untuk mendengar gema yang memanggilnya “bos”.",

    "Dalam dunia paralel, {item} adalah presiden negara yang hanya berisi perasaan-perasaan gagal move on.",

    "Banyak orang percaya {item} bisa menghapus kenangan, kecuali kenangan saat dihina murid TK.",

    "Di universitas supranatural, {item} kuliah jurusan komunikasi dengan cermin retak.",

    "Warga pasar melihat {item} membeli cabe satu ons menggunakan uang daun.",

    "Dalam sebuah festival aneh, {item} memenangkan lomba tarik tambang melawan angin puting beliung.",

    "{item} pernah mengajukan lamaran kerja sebagai suster, tapi ditolak karena terlalu sering tidur siang.",

    "Suatu hari, {item} menyamar jadi tiang listrik dan menguping gosip burung-burung liar.",

    "Peramal mengatakan {item} akan jatuh cinta pada jam dinding yang tak pernah menunjukkan waktu benar.",

    "{item} pernah menghilang tiba-tiba, kemudian kembali membawa sertifikat pelatihan ninja dari Jepang.",

    "Menurut rumor, {item} bisa berbicara lancar bahasa planet Mars tapi hanya saat lapar.",

    "Di sekolah sihir, {item} menjadi alat praktik tapi malah mengajar muridnya tentang pajak bumi dan bangunan.",

    "Saat pesta ulang tahun, {item} menyanyikan lagu selamat ulang tahun dengan nada lagu kebangsaan negara asing.",

    "{item} pernah berdebat selama 6 jam dengan pintu lemari mengenai siapa yang lebih sering dibanting.",

    "Menurut pengamat fenomena aneh, {item} muncul di mimpi semua orang ketika mereka butuh alasan untuk menunda pekerjaan.",

    "Pada akhirnya, {item} mengaku hanya ingin hidup normal, tapi bagaimana bisa hidup normal kalau setiap hari diburu oleh sendok terbang?"

    ];

    const randomIndex = Math.floor(Math.random() * randomList.length);
    const template = randomList[randomIndex];

    const story = template.replaceAll("{item}", item);

    return story;
}

export default class ItemController {
    static getItems(req, res) {
        return res.json(items);
    }
    static createItem(req, res) {
        if (!req.body || !req.body.item) {
        return res.status(400).json({
            error: "Request body harus berisi JSON dengan field 'item'"
        });
    }
        const newId = items.length ? items[items.length - 1].id + 1 : 1;
        const { item } = req.body;
        const newItem = {
            id: newId,
            item,
            story: generateStory(item) 
        };
        items.push(newItem);
        fs.writeFile("./items.json", JSON.stringify(items, null, 2), err => {
            if (err) return res.json(err);
            return res.json({ message: "Item added", data: newItem });
        });
    }
    static editItem(req, res) {
        const id = Number(req.params.id);
        const index = items.findIndex(i => i.id === id);
        if (index === -1) {
            return res.status(404).json({ message: "Item not found" });
        }
        const { item } = req.body;
        items[index] = { 
            id,
            item, 
            story: generateStory(item)
        };
        fs.writeFile("./items.json", JSON.stringify(items, null, 2), err => {
            if (err) return res.json(err);
            return res.json({ message: "Item edited" });
        });
    }
    static deleteItem(req, res) {
        const id = Number(req.params.id);
        const index = items.findIndex(i => i.id === id);
        if (index === -1) {
            return res.status(404).json({ message: "Item not found" });
        }
        const deleted = items[index];
        items.splice(index, 1);
        fs.writeFile("./items.json", JSON.stringify(items, null, 2), err => {
            if (err) return res.json(err);
            return res.json({ message: `Item deleted: ${deleted.item}` });
        });
    }
}
