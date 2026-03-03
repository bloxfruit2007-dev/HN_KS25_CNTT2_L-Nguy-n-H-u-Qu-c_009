const VALID_GENRES = ["Pop", "Rap", "Ballad", "Rock", "Electronic", "Indie"];

let playlist = [
  { id: 1, title: "Shape of You", artist: "Ed Sheeran", genre: "Pop", duration: 240 },
  { id: 2, title: "Lose Yourself", artist: "Eminem", genre: "Rap", duration: 326 },
  { id: 3, title: "Someone Like You", artist: "Adele", genre: "Ballad", duration: 285 },
  { id: 4, title: "Bohemian Rhapsody", artist: "Queen", genre: "Rock", duration: 354 },
  { id: 5, title: "Faded", artist: "Alan Walker", genre: "Electronic", duration: 212 }
];

function showMenu() {
  return Number(prompt(`
===== MENU QUẢN LÝ PLAYLIST =====
1. khởi tạo playlist
2. Thêm bài hát
3. Xóa bài hát
4. Hiển thị playlist
5. Cập nhật bài hát
6. Tìm kiếm bài hát
7. Lọc theo thể loại
8. Tính tổng thời lượng playlist
9. Sắp xếp playlist theo thời lượng
10.Xác định trend nhạc
0. Thoát
Chọn chức năng: 
`));
}

function handleMenu(choice) {
  switch (choice) {

    case 1:
        console.log("Khởi tạo thành công");
        console.log("Danh sách ban đầu của bạn là");
        console.log("1 | Shape of You      | Ed Sheeran  | Pop        | 240");
        console.log("2 | Lose Yourself     | Eminem      | Rap        | 326");
        console.log("3 | Someone Like You  | Adele       | Ballad     | 285");
        console.log("4 | Bohemian Rhapsody | Queen       | Rock       | 354");
        console.log("5 | Faded             | Alan Walker | Electronic | 212");

        break;
    case 2://thêm
      function addSong() {
        const id = Number(prompt("Nhập ID:"));
        const title = prompt("Nhập tên bài hát:");
        const artist = prompt("Nhập nghệ sĩ:");
        const genre = prompt("Nhập thể loại:");
        const duration = Number(prompt("Nhập thời lượng (giây):"));

        if (!Number.isInteger(id)) return "ID phải là số nguyên.";
        if (playlist.some(song => song.id === id)) return "ID đã tồn tại.";

        if (!VALID_GENRES.includes(genre)) return "Thể loại không hợp lệ.";
        if (!Number.isInteger(duration) || duration <= 0)
          return "Thời lượng phải > 0.";

        playlist.push({ id, title, artist, genre, duration });
        return "Thêm bài hát thành công!";
      }
      console.log(addSong());
      break;

    case 3://xóa
      function deleteSong() {
        const id = Number(prompt("Nhập ID cần xóa:"));
        const index = playlist.findIndex(song => song.id === id);
        if (index === -1) return "Không tìm thấy bài hát.";

        playlist.splice(index, 1);
        return "Xóa thành công!";
      }
      console.log(deleteSong());
      break;
    case 4:// hiển thị
         function showPlaylist() {
        if (playlist.length === 0) {
          console.log("Playlist đang trống.");
          return;
        }

        console.log("===== DANH SÁCH PLAYLIST =====");
        playlist.forEach(song => {
          console.log(
            `ID: ${song.id}, Title: ${song.title}, Artist: ${song.artist}, Genre: ${song.genre}, Duration: ${song.duration} giây`
          );
        });
      }
      showPlaylist();
      break;
    case 5://cập nhật ttin
        function updateSong(){
            const id= Number(prompt("Nhập ID cần cập nhật"));
            const song= playlist.find(s=> s.id=== id);
            if (!song) return"Không tìm thấy bài hát.";
            const newDuration =Number(prompt("Nhập thời lượng mới (bỏ trống nếu không đổi):"));
            const newGenre = prompt("Nhập thể loại mới(bỏ trống nếu không đổi):");

            if (newDuration){
                if (! Number.isInteger(newDuration, newDuration <= 0))
                return "Thời lượng không hợp lệ.";
                song.duration = newDuration;
                
            }
            if (newGenre){
                if (!VALID_GENRES.includes(newGenre))
                return "Thể loại không hợp lệ.";
                song.genre=newGenre;
            }
            return"Cập nhật thành công";
        }
        console.log(updateSong());
        
      
      break;

    case 6://tìm
      function searchSong() {
        const type = prompt("Tìm theo 'title' hay 'artist'?");
        const value = prompt("Nhập giá trị cần tìm:");

        switch (type) {
          case "title":
            return playlist.find(
              song => song.title.toLowerCase() === value.toLowerCase()
            ) || "Không tìm thấy.";

          case "artist":
            const songs = playlist.filter(
              song => song.artist.toLowerCase() === value.toLowerCase()
            );
            return songs.length > 0 ? songs : "Không có bài hát.";

          default:
            return "Kiểu tìm kiếm không hợp lệ.";
        }
      }
      console.log(searchSong());
      break;

    case 7://lọc
      function filterByGenre() {
        const genre = prompt("Nhập thể loại:");
        if (!VALID_GENRES.includes(genre))
          return "Thể loại không hợp lệ.";

        const songs = playlist.filter(song => song.genre === genre);
        return songs.length > 0 ? songs : "Không có bài hát thuộc thể loại này.";
      }
      console.log(filterByGenre());
      break;
    case 8:
        
      
        break;
    case 9:
        break;
    case 10:
        break;
    case 0:
      console.log("Thoát chương trình!");
      return false;

    default:
      console.log("Lựa chọn không hợp lệ!");
  }

  return true;
}

let running = true;
while (running) {
  const choice = showMenu();
  running = handleMenu(choice);
}