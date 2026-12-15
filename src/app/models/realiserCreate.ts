export interface RealiserCreate{
  dateRealisation: string;
  echantillon: {
    codeEchantillon : number;
  };
  typeAnalyse: {
    refTypeAnalyse : number;
  };
}

