(() => {
    const storageKey = "georgian-posts-popup-shown";

    if (!localStorage.getItem(storageKey)) {
        alert("გაფრთხილება: შესაძლოა გრამატიკული და სიტყვიერი შეცდომები იყოს ტექსში რადგანაც ეს ყველაფერი ჩემი ხელით ნათარგმნი არ არის!");
        localStorage.setItem(storageKey, "true");
    }
})();
