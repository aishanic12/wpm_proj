angular.module('diariumApp')
.controller('CalendarController', function($scope) {
  $scope.vm = {};

  // Example diary entries
  $scope.vm.entriesByDate = {
    '2025-11-01': [
      { title: 'Beach walk', content: 'Felt calm and grateful.' },
      { title: 'Dinner with friends', content: 'Great food and laughter!' }
    ],
    '2025-11-02': [
      { title: 'Study session', content: 'Completed AI revision.' }
    ]
  };

  // Generate days of current month
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  $scope.days = [];
  for (let i = 1; i <= daysInMonth; i++) {
    const dateString = `${year}-${(month + 1).toString().padStart(2, '0')}-${i
      .toString()
      .padStart(2, '0')}`;
    $scope.days.push({ date: i, dateString });
  }

  // Handle date click
  $scope.vm.selectDate = function(dateString) {
    $scope.vm.selectedDate = dateString;
  };
});
