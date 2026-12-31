    const findTheOldest = function(people) {
    const currentYear = new Date().getFullYear();

    const oldestPeople = people.sort(function(a, b) {
    // Si yearOfDeath n'existe pas, on utilise l'année actuelle
    const lastPerson = (a.yearOfDeath || currentYear) - a.yearOfBirth;
    const nextPerson = (b.yearOfDeath || currentYear) - b.yearOfBirth;

    return lastPerson > nextPerson ? -1 : 1;
});

  // Retourne la personne la plus âgée (la 1ère du tableau trié)
    return oldestPeople[0];
};

// Do not edit below this line
module.exports = findTheOldest;
