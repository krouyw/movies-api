const contentToWriteFile = 'some content'
const contentCsvToWriteFile = [[contentToWriteFile]]

const contentToJSON = [{ test: 'yes' }]
const resultJSON = JSON.stringify(contentToJSON)

const contentToCSV = [{ test: 'yes' }]
const resultCSV = [['test'], ['yes']]

const resultPath = '/Users/user/strada/BR-3/movies/exportData'

export {
  contentCsvToWriteFile,
  contentToCSV,
  contentToJSON,
  contentToWriteFile,
  resultCSV,
  resultJSON,
  resultPath,
}
